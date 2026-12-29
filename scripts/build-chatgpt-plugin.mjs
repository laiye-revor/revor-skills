import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { deflateRawSync } from 'node:zlib';

// 从同一仓库的现有 Skill 生成提交包，不维护第二份业务说明，也不读取环境文件。
const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'plugins/chatgpt');
const skills = [
  'revor-get-started', 'revor-account-setup', 'revor-agent-setup', 'revor-knowledge-base',
  'revor-company-discovery', 'revor-company-research', 'revor-contact-search', 'revor-customs-data',
  'revor-linkedin', 'revor-outreach', 'revor-inbox-and-opportunities',
];
// 按技能显式列出可上传的业务指南，禁止把独立客户端的配置和脚本一并带入。
const guides = {
  'revor-agent-setup': ['inbound', 'outbound'],
  'revor-outreach': ['campaigns'],
};
const payload = new Map();
for (const relative of ['plugin.json', 'mcp.json', 'assets/logo.png']) {
  payload.set(relative, await fs.readFile(path.join(source, relative)));
}
// 只导出 MCP 操作说明，避免把独立客户端的密钥配置、脚本及重试规则交给 ChatGPT。
for (const name of skills) {
  const relative = 'skills/' + name + '/SKILL.md';
  const file = path.join(root, relative);
  assert.equal(await fs.realpath(file), file);
  const text = (await fs.readFile(file, 'utf8')).replaceAll('\r\n', '\n');
  const [main, standalone, ...extra] = text.split('\n## Standalone clients\n');
  assert(!extra.length, relative);
  if (standalone !== undefined) assert(standalone.includes('references/standalone.md'), relative);
  const match = main.match(/^---\n([\s\S]*?)\n---\n/);
  assert(match, relative);
  const fields = Object.fromEntries(match[1].split('\n').map(line => {
    const colon = line.indexOf(':');
    assert(colon > 0, relative);
    return [line.slice(0, colon), line.slice(colon + 1).trim()];
  }));
  assert.equal(fields.name, name);
  assert(fields.description && fields.description.length <= 1024);
  const metadata = Object.entries(fields).filter(([key]) => !['name', 'description'].includes(key));
  const content = [
    '---', 'name: ' + name, 'description: ' + JSON.stringify(fields.description), 'metadata:',
    ...metadata.map(([key, value]) => '  ' + key + ': ' + JSON.stringify(value)),
    '---', '', main.slice(match[0].length).trim(), '',
  ].join('\n');
  const expected = (guides[name] ?? []).map(id => 'references/' + id + '.md');
  const links = [...content.matchAll(/\]\((references\/[^)]+)\)/g)].map(match => match[1]);
  assert.deepEqual(links.sort(), expected.sort(), relative);
  const localOnly = /standalone\.md|scripts\/|REVOR_API_KEY/;
  assert.doesNotMatch(content, localOnly);
  for (const link of expected) {
    const key = 'skills/' + name + '/' + link;
    const sourceFile = path.join(root, key);
    assert.equal(await fs.realpath(sourceFile), sourceFile);
    const guide = (await fs.readFile(sourceFile, 'utf8')).replaceAll('\r\n', '\n');
    assert.doesNotMatch(guide, localOnly);
    payload.set(key, Buffer.from(guide));
  }
  payload.set(relative, Buffer.from(content));
}
const files = [...payload.keys()].sort();
const manifest = JSON.parse(await fs.readFile(path.join(source, 'plugin.json'), 'utf8'));
const mcp = JSON.parse(await fs.readFile(path.join(source, 'mcp.json'), 'utf8'));
const ext = manifest.extensions['com.openai'];
assert.equal(ext.onboardingSkill, './skills/revor-get-started/SKILL.md');
assert(payload.has(ext.onboardingSkill.slice(2)), '安装引导必须引用本次 ZIP 内的技能');
const ui = ext.interface;
assert.equal(manifest.name, 'revor-ai');
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
assert(ui.displayName.length <= 30 && ui.shortDescription.length <= 30);
assert(ui.longDescription.length <= 4000 && ui.developerName.length <= 80);
assert.equal(ui.category, 'Business & Operations');
assert(ui.defaultPrompt.length <= 3 && new Set(ui.defaultPrompt).size === ui.defaultPrompt.length);
assert(ui.defaultPrompt.every(p => p.length <= 128 && !p.includes('@')));
for (const field of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) {
  assert.equal(new URL(ui[field]).protocol, 'https:');
}
// 技能更新保留管理页的审核用例，本地回归用例不打入 ZIP。
const cases = JSON.parse(await fs.readFile(path.join(source, 'review-cases.json'), 'utf8'));
assert.equal(cases.positive.length, 5);
assert.equal(cases.negative.length, 3);
for (const item of cases.positive) {
  for (const field of ['description', 'prompt', 'tools_triggered', 'expected_behavior']) {
    assert.equal(typeof item[field], 'string');
    assert(item[field].length > 0);
  }
}
for (const item of cases.negative) assert(item.description && item.prompt);
const server = mcp.mcpServers['revor-ai'];
assert.equal(server.type, 'streamable-http');
assert.equal(server.url, 'https://revor.ai/api/mcp');
assert.equal(server.extensions['com.openai'].auth.type, 'oauth');
assert.equal(server.extensions['com.openai'].auth.client.mode, 'dcr');
assert.equal(server.extensions['com.openai'].auth.authorizationUrl, 'https://revor.ai/api/mcp-auth/oauth2/authorize');
assert.equal(server.extensions['com.openai'].auth.tokenUrl, 'https://revor.ai/api/mcp-auth/oauth2/token');
assert.equal(server.extensions['com.openai'].auth.registrationUrl, 'https://revor.ai/api/mcp-auth/oauth2/register');
const logo = payload.get('assets/logo.png');
assert.equal(logo.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
const width = logo.readUInt32BE(16), height = logo.readUInt32BE(20);
assert(width === height && width >= 48 && width <= 1024 && logo.length <= 1024 * 1024);
for (const field of ['composerIcon', 'logo']) assert(files.includes(ui[field].replace(/^\.\//, '')));

// Node 标准库生成普通 ZIP；固定时间戳和文件顺序便于重新打包后核对哈希。
// 仅打包白名单 Skill 及资源，不执行插件内容，也不对 MCP 发起业务调用。
function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}
const entries = [];
const central = [];
const inventory = [];
let offset = 0;
for (const relative of files) {
  const data = payload.get(relative);
  if (!relative.endsWith('.png')) {
    assert(!/"(?:clientSecret|test_credentials|reviewer_instructions)"\s*:/.test(data.toString()));
  }
  const name = Buffer.from(relative);
  const compressed = deflateRawSync(data, { level: 9 });
  const crc = crc32(data);
  const header = Buffer.alloc(30);
  header.writeUInt32LE(0x04034b50, 0);
  header.writeUInt16LE(20, 4);
  header.writeUInt16LE(0x800, 6);
  header.writeUInt16LE(8, 8);
  header.writeUInt16LE(0x5c21, 12); // 2026-01-01，DOS 日期。
  header.writeUInt32LE(crc, 14);
  header.writeUInt32LE(compressed.length, 18);
  header.writeUInt32LE(data.length, 22);
  header.writeUInt16LE(name.length, 26);
  entries.push(header, name, compressed);
  const record = Buffer.alloc(46);
  record.writeUInt32LE(0x02014b50, 0);
  record.writeUInt16LE(20, 4);
  record.writeUInt16LE(20, 6);
  header.copy(record, 8, 6, 28);
  record.writeUInt32LE(offset, 42);
  central.push(record, name);
  offset += header.length + name.length + compressed.length;
  inventory.push({ path: relative, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') });
}
const directory = Buffer.concat(central);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(directory.length, 12);
end.writeUInt32LE(offset, 16);
const archive = Buffer.concat([...entries, directory, end]);
const outputDirectory = path.join(root, 'dist/chatgpt');
await fs.mkdir(outputDirectory, { recursive: true });
const basename = `${manifest.name}-${manifest.version}`;
const output = path.join(outputDirectory, `${basename}.zip`);
await fs.writeFile(output, archive);
const report = {
  archive: `${basename}.zip`, bytes: archive.length,
  sha256: createHash('sha256').update(archive).digest('hex'), files: inventory,
  validation: 'Local package checks only; not an official schema or portal review.',
  pending: ['Verified publisher and domain verification', 'Reviewer account and authenticated live test runs', 'Accessible demo recording URL', 'Portal MCP scan and publication availability'],
};
await fs.writeFile(path.join(outputDirectory, `${basename}.validation.json`), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ output, bytes: report.bytes, sha256: report.sha256, files: files.length }, null, 2));

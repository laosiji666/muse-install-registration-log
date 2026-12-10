// seed.js — generic example entries, shown on first run only.
//
// Everything in this file is placeholder data. It exists so a fresh
// install is not an empty page. Never put real accounts, passwords,
// API keys, tokens, or any personal information in here.
//
// Text fields use { zh, en } objects so the examples read naturally in
// both languages. User-entered records are plain strings and are shown
// exactly as typed, in either language.
(function () {
  'use strict';

  function isoDate(d) {
    return d.toISOString().slice(0, 10);
  }

  function daysAgo(n) {
    var d = new Date();
    d.setDate(d.getDate() - n);
    return isoDate(d);
  }

  window.SEED_DATA = {
    projects: [
      {
        id: 'seed-project-1',
        type: 'project',
        date: daysAgo(0),
        name: 'example-project',
        what: {
          zh: '示例 Git 项目：演示一条安装记录长什么样。',
          en: 'Example Git project: shows what an install record looks like.'
        },
        purpose: {
          zh: '做演示和占位用，帮你熟悉每一条记录要填什么。',
          en: 'Demo / placeholder entry, so you can see what each record holds.'
        },
        usage: {
          zh: '点“新增项目”照着它填一条你自己的；不需要时直接删掉。',
          en: 'Use "Add project" to add one of your own the same way; delete this one when you no longer need it.'
        },
        machineStatus: 'works',
        machineReason: {
          zh: '本机可直接运行，无需额外配置。',
          en: 'Runs directly on this machine, no extra setup.'
        },
        freeStatus: 'free',
        freeNote: {
          zh: '免费，无需付费。',
          en: 'Free, no payment needed.'
        },
        location: '~/workspace/example-project',
        isExample: true
      },
      {
        id: 'seed-project-2',
        type: 'project',
        date: daysAgo(1),
        name: 'demo-cli-tool',
        what: {
          zh: '示例命令行工具：演示“能用但受限”这种状态怎么写。',
          en: 'Example CLI tool: shows how a "works with limits" status is written.'
        },
        purpose: {
          zh: '演示一条受限记录：有的功能能用，有的因为环境原因跑不起来。',
          en: 'Demo of a limited record: some features work, others cannot run in this environment.'
        },
        usage: {
          zh: '按项目 README 里的步骤安装；受限原因写在“本机状态”里。',
          en: 'Install by following the project README; the limitation is noted under "Works on this machine".'
        },
        machineStatus: 'limited',
        machineReason: {
          zh: '基础功能可用，个别功能需要本机没有的依赖。',
          en: 'Core features work; a few need dependencies this machine does not have.'
        },
        freeStatus: 'free-tier',
        freeNote: {
          zh: '免费版够用，高级功能需付费。',
          en: 'Free tier is enough; advanced features are paid.'
        },
        location: '~/workspace/demo-cli-tool',
        isExample: true
      }
    ],
    registrations: [
      {
        id: 'seed-reg-1',
        type: 'registration',
        date: daysAgo(0),
        site: 'example.com',
        account: 'user@example.com',
        status: 'active',
        credLocation: 'stored in vault',
        isExample: true
      }
    ]
  };
})();

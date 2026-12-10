// i18n.js — bilingual UI text (Chinese + English).
// Every user-visible string in the app lives here, in both languages.
// Switch with setLang('zh' | 'en'); the choice is saved in localStorage.
(function () {
  'use strict';

  var DICT = {
    zh: {
      'app.title': '安装与注册日志',
      'app.subtitle': '每天装了什么 Git 项目、注册了什么网站，都记在这里。',
      'app.langToggle': 'EN',
      'app.langToggleTitle': '切换到 English',
      'stats.todayProjects': '今天装的项目',
      'stats.worksOnMachine': '其中本机能用',
      'stats.todayRegs': '今天注册 / 开通',
      'stats.total': '累计',
      'stats.totalProjects': '个项目',
      'stats.totalRegs': '条注册记录',
      'sync.auto': '每天 23:03 自动同步',
      'sync.last': '上次同步',
      'sync.never': '尚未同步',
      'sync.now': '立即同步',
      'sync.done': '已同步',
      'search.placeholder': '搜索项目或网站…',
      'filter.all': '全部',
      'filter.projects': '只看项目',
      'filter.registrations': '只看注册',
      'filter.works': '本机能用',
      'filter.limited': '受限 / 用不了',
      'actions.addProject': '记一个项目',
      'actions.addRegistration': '记一次注册',
      'actions.exportJson': '导出 JSON',
      'actions.exportMd': '导出 Markdown',
      'actions.edit': '编辑',
      'actions.delete': '删除',
      'actions.save': '保存',
      'actions.cancel': '取消',
      'form.date': '日期',
      'form.name': '项目 / 仓库名',
      'form.namePh': '例如：example-project',
      'form.what': '作用（它是干什么的）',
      'form.whatPh': '一句话说明这个项目是干什么的',
      'form.purpose': '用途 / 用来做什么',
      'form.purposePh': '你拿它来解决什么问题',
      'form.usage': '用法（怎么用）',
      'form.usagePh': '怎么安装、怎么运行、常用命令',
      'form.machineStatus': '本机是否能用',
      'form.machineReason': '本机状态说明',
      'form.machineReasonPh': '为什么能用 / 为什么受限 / 为什么用不了',
      'form.freeStatus': '是否免费',
      'form.freeNote': '费用说明',
      'form.freeNotePh': '免费版够不够用、哪里要付费',
      'form.location': '装在哪里',
      'form.locationPh': '例如：~/workspace/example-project',
      'form.site': '网站',
      'form.sitePh': '例如：example.com',
      'form.account': '账号',
      'form.accountPh': '例如：user@example.com',
      'form.status': '状态',
      'form.credLocation': '密码存放在哪里',
      'form.credLocationPh': '例如：已存保管库（只写存放位置，不写密码本身）',
      'machine.works': '本机能用',
      'machine.limited': '能用但受限',
      'machine.broken': '本机用不了',
      'machine.unverified': '未验证',
      'free.free': '免费',
      'free.freeTier': '免费版',
      'free.paid': '付费',
      'reg.active': '已开通',
      'reg.pending': '待审核',
      'reg.closed': '已关闭',
      'labels.what': '作用',
      'labels.purpose': '用途',
      'labels.usage': '用法',
      'labels.machine': '本机',
      'labels.free': '费用',
      'labels.location': '位置',
      'labels.account': '账号',
      'labels.status': '状态',
      'labels.cred': '密码',
      'badge.example': '示例',
      'empty.title': '这里还没有记录',
      'empty.body': '点右上角“记一个项目”或“记一次注册”，把今天装的、注册的记下来。',
      'empty.noMatch': '没有符合筛选的记录，换个关键词或筛选试试。',
      'confirm.delete': '确定删除这条记录吗？删了就找不回来了。',
      'modal.addProject': '记一个项目',
      'modal.editProject': '编辑项目',
      'modal.addReg': '记一次注册',
      'modal.editReg': '编辑注册',
      'footer.note': '密码不写在这个页面里，只记存放位置；查密码走保管库。数据只存在你的浏览器里（localStorage），不会上传到任何地方。',
      'footer.repo': '开源项目',
      'section.projects': 'Git 项目',
      'section.registrations': '网站注册',
      'date.today': '今天',
      'date.yesterday': '昨天'
    },
    en: {
      'app.title': 'Install & Registration Log',
      'app.subtitle': 'A daily log of the Git projects you install and the websites you register.',
      'app.langToggle': '中文',
      'app.langToggleTitle': 'Switch to Chinese',
      'stats.todayProjects': "Projects installed today",
      'stats.worksOnMachine': 'Working on this machine',
      'stats.todayRegs': 'Registered today',
      'stats.total': 'Total',
      'stats.totalProjects': 'projects',
      'stats.totalRegs': 'registrations',
      'sync.auto': 'Auto-sync daily at 23:03',
      'sync.last': 'Last sync',
      'sync.never': 'Not synced yet',
      'sync.now': 'Sync now',
      'sync.done': 'Synced',
      'search.placeholder': 'Search projects or sites…',
      'filter.all': 'All',
      'filter.projects': 'Projects only',
      'filter.registrations': 'Registrations only',
      'filter.works': 'Works on this machine',
      'filter.limited': 'Limited / unusable',
      'actions.addProject': 'Add project',
      'actions.addRegistration': 'Add registration',
      'actions.exportJson': 'Export JSON',
      'actions.exportMd': 'Export Markdown',
      'actions.edit': 'Edit',
      'actions.delete': 'Delete',
      'actions.save': 'Save',
      'actions.cancel': 'Cancel',
      'form.date': 'Date',
      'form.name': 'Project / repo name',
      'form.namePh': 'e.g. example-project',
      'form.what': 'What it does',
      'form.whatPh': 'One line: what is this project for',
      'form.purpose': 'Purpose / what you use it for',
      'form.purposePh': 'What problem you use it to solve',
      'form.usage': 'How to use it',
      'form.usagePh': 'How to install, run, and common commands',
      'form.machineStatus': 'Works on this machine?',
      'form.machineReason': 'Machine status note',
      'form.machineReasonPh': 'Why it works / why it is limited / why it does not work',
      'form.freeStatus': 'Is it free?',
      'form.freeNote': 'Pricing note',
      'form.freeNotePh': 'Is the free tier enough, what costs money',
      'form.location': 'Installed at',
      'form.locationPh': 'e.g. ~/workspace/example-project',
      'form.site': 'Website',
      'form.sitePh': 'e.g. example.com',
      'form.account': 'Account',
      'form.accountPh': 'e.g. user@example.com',
      'form.status': 'Status',
      'form.credLocation': 'Where the password lives',
      'form.credLocationPh': 'e.g. stored in vault (location only — never the password itself)',
      'machine.works': 'Works',
      'machine.limited': 'Works with limits',
      'machine.broken': "Doesn't work",
      'machine.unverified': 'Unverified',
      'free.free': 'Free',
      'free.freeTier': 'Free tier',
      'free.paid': 'Paid',
      'reg.active': 'Active',
      'reg.pending': 'Pending review',
      'reg.closed': 'Closed',
      'labels.what': 'What',
      'labels.purpose': 'Purpose',
      'labels.usage': 'Usage',
      'labels.machine': 'Machine',
      'labels.free': 'Cost',
      'labels.location': 'Location',
      'labels.account': 'Account',
      'labels.status': 'Status',
      'labels.cred': 'Password',
      'badge.example': 'Example',
      'empty.title': 'No records yet',
      'empty.body': 'Use “Add project” or “Add registration” above to log what you installed or registered today.',
      'empty.noMatch': 'Nothing matches this search or filter. Try another keyword or filter.',
      'confirm.delete': 'Delete this record? This cannot be undone.',
      'modal.addProject': 'Add a project',
      'modal.editProject': 'Edit project',
      'modal.addReg': 'Add a registration',
      'modal.editReg': 'Edit registration',
      'footer.note': 'Passwords are never written on this page — only where they are stored. Check the vault for the password itself. Data lives only in your browser (localStorage) and is never uploaded anywhere.',
      'footer.repo': 'Open source',
      'section.projects': 'Git projects',
      'section.registrations': 'Website registrations',
      'date.today': 'Today',
      'date.yesterday': 'Yesterday'
    }
  };

  var stored = null;
  try { stored = localStorage.getItem('irl-lang'); } catch (e) { stored = null; }
  var nav = (typeof navigator !== 'undefined' && navigator.language) || 'en';
  var LANG = stored || (nav.toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en');
  if (!DICT[LANG]) LANG = 'en';

  function t(key) {
    var d = DICT[LANG] || DICT.en;
    return (key in d) ? d[key] : (DICT.en[key] || key);
  }

  // A field may be a plain string (user input, shown as typed) or a
  // { zh, en } object (seed examples). Pick the current language.
  function localized(value) {
    if (value && typeof value === 'object') {
      return value[LANG] || value.en || value.zh || '';
    }
    return value || '';
  }

  function setLang(l) {
    if (!DICT[l]) return;
    LANG = l;
    try { localStorage.setItem('irl-lang', l); } catch (e) {}
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', l === 'zh' ? 'zh-CN' : 'en');
    }
  }

  function getLang() { return LANG; }

  window.I18N = { t: t, localized: localized, setLang: setLang, getLang: getLang };
})();

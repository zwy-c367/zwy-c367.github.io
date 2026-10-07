/* No analytics, external fonts, remote assets, or data uploads. */
(() => {
  'use strict';
  const copy = {
    en: {
      researchCurrent: 'Current work',
      embodiedDescription: 'Training and evaluating XVLA-wu on LIBERO and Meta-World.',
      videoDescription: 'An interest in generating video content.',
      visionDescription: 'Traditional vision methods and image understanding.',
      relatedProject: 'Related project',

       resultsTitle:"Evaluation results", resultsContext:"X-VLA-WU · selected checkpoints", steps:"steps", successfulEpisodes:"successful episodes", pp:"pp", liberoComparator:"vs. team-evaluated XVLA (93.05%)", metaComparator:"vs. X-VLA-WU at 50k (68.50%)",  liberoDetails:"Suite breakdown & checkpoints", metaDetails:"Difficulty breakdown & checkpoints", liberoTableLabel:"LIBERO evaluation results", metaTableLabel:"Meta-World evaluation results", liberoCaption:"X-VLA-WU · 500 episodes per suite", metaCaption:"50 tasks · 20 episodes per task at 82k", suite:"Suite", difficulty:"Difficulty", overall:"Overall", tasks:"tasks", liberoNote:"These columns compare checkpoints of X-VLA-WU. The separately reported 93.05% XVLA result comes from the team’s evaluation of official weights, not the paper’s reported score.", metaNote:"Overall success is pooled across all episodes, not averaged equally across difficulty groups. Hard decreased by 3.33 pp. The 50k and 82k evaluation plans share 1,000 episodes, seed 4042, a 500-step limit, and 5-step replanning; runtime logs remain to be checked.", checkpointHistory:"Reported checkpoints", resultsFootnote:"Success counts are transcribed from evaluation screenshots; checkpoint metadata has been checked on the training server. Original per-episode logs remain to be located. Differences are descriptive, not statistical significance claims.",
      skip:'Skip to content', navigation:'Main navigation', navAbout:'About', navResearch:'Research', navProjects:"Work", navContact:"Contact",
       undergraduate:'Undergraduate', university:'Sichuan Agricultural University',    
       aboutLead:"I’m an undergraduate at Sichuan Agricultural University. My interests are embodied intelligence, video generation, and computer vision.", aboutBody:"Recently, I’ve been working on ParaMorph, a collaborative embodied intelligence project. I handle XVLA-wu training and evaluation on LIBERO and Meta-World, as well as reproducing related methods.", 
      researchTitle:'Research interests',  embodiedTitle:"Embodied intelligence",   videoTitle:"Video generation",   visionTitle:"Computer vision",  
      projectsTitle:"Research & projects",  projectType:"Collaborative project",  privateRepo:'Private collaborative repository', myContribution:"My role", roleBody:"I’m responsible for training and evaluating XVLA-wu on LIBERO and Meta-World, and reproducing related methods.", completedTitle:'XVLA-wu · Training & evaluation', completed:"Completed", completedBody:"Training and evaluation on both benchmarks are complete. Results for the selected checkpoints are listed below.", ongoingTitle:'Motivational experiments', inTraining:"In training", ongoingBody:"I’m currently running the motivation experiments on RoboCasa365 with π0.5. The plan is to compare LoRA adaptation across manipulation directions using gradient similarity, cross-operation success rates, and parameter trajectories.", updated:'Last updated',
       learningTitle:"PyTorch implementations", learningBody:"My earlier learning code for neural networks, image classification, and object detection.", contactTitle:"Contact",  backTop:'Back to top'
    },
    zh: {
      researchCurrent: '目前的主要工作',
      embodiedDescription: 'XVLA-wu 的训练与评测，主要使用 LIBERO 和 Meta-World。',
      videoDescription: '关注视频内容的生成。',
      visionDescription: '传统视觉方法与图像理解。',
      relatedProject: '相关项目',

       resultsTitle:"评测结果", resultsContext:"X-VLA-WU · 选定检查点", steps:"步", successfulEpisodes:"成功回合 / 总回合", pp:"个百分点", liberoComparator:"对比团队实测 XVLA（93.05%）", metaComparator:"对比 X-VLA-WU 50k（68.50%）",  liberoDetails:"查看套件与检查点详情", metaDetails:"查看难度分组与检查点详情", liberoTableLabel:"LIBERO 评测结果", metaTableLabel:"Meta-World 评测结果", liberoCaption:"X-VLA-WU · 每套件 500 回合", metaCaption:"50 个任务 · 82k 每任务 20 回合", suite:"套件", difficulty:"难度", overall:"总体", tasks:"个任务", liberoNote:"表中各列比较 X-VLA-WU 的不同检查点。另列的 XVLA 93.05% 为团队使用官方权重实测的结果，并非论文报告值。", metaNote:"总成功率按全部回合汇总，不对四个难度组做等权平均。Hard 组相较 50k 下降 3.33 个百分点。50k 与 82k 评测计划均为 1000 回合、seed 4042、最多 500 步、每 5 步重规划；实际运行日志仍待核对。", checkpointHistory:"已记录的检查点", resultsFootnote:"成功次数来自评测截图，检查点元数据已在训练服务器核对；逐回合原始日志仍待定位。差值作描述性展示，不代表统计显著性。",
      skip:'跳转至正文', navigation:'主导航', navAbout:'关于我', navResearch:'研究方向', navProjects:"研究与项目", navContact:"联系方式",
       undergraduate:'本科生', university:'四川农业大学',    
       aboutLead:"我是钟伟洪，四川农业大学本科生。我的研究兴趣是具身智能、视频生成和计算机视觉。", aboutBody:"最近主要在做具身智能相关的合作项目 ParaMorph。我负责 XVLA-wu 在 LIBERO 和 Meta-World 上的训练、测试，以及相关方法的复现。", 
      researchTitle:"研究兴趣",  embodiedTitle:'具身智能',   videoTitle:'视频生成',   visionTitle:"计算机视觉",  
      projectsTitle:"研究与项目",  projectType:"合作项目",  privateRepo:'私人合作仓库', myContribution:'我的工作', roleBody:"我负责 XVLA-wu 在 LIBERO 和 Meta-World 上的训练、测试，以及相关方法的复现。", completedTitle:'XVLA-wu · 训练与评测', completed:'已完成', completedBody:"两个基准上的训练和测试均已完成，选定检查点的结果列在下方。", ongoingTitle:'动机实验', inTraining:'训练中', ongoingBody:"目前正在跑 RoboCasa365 上的动机实验，使用 π0.5 比较不同操作方向下的 LoRA 适配。后续会分析梯度相似度、跨操作成功率和参数轨迹。", updated:'最近更新',
       learningTitle:"PyTorch 学习与实现", learningBody:"早期学习 PyTorch 时写的代码，包括神经网络基础、图像分类和目标检测。", contactTitle:"联系方式",  backTop:'回到顶部'
    }
  };
  const toggle = document.getElementById('language-toggle');
  let locale = 'en';
  try { if (localStorage.getItem('weihong-locale') === 'zh') locale = 'zh'; } catch (_) {}
  function setLocale(next) {
    locale = next;
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = copy[locale][el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-aria-i18n]').forEach(el => el.setAttribute('aria-label', copy[locale][el.dataset.ariaI18n]));
    toggle.textContent = locale === 'en' ? '中文' : 'English';
    toggle.setAttribute('aria-label', locale === 'en' ? '切换为中文' : 'Switch to English');
    document.title = locale === 'zh' ? '钟伟洪 · Weihong Zhong' : 'Weihong Zhong · 钟伟洪';
    document.querySelector('meta[name="description"]').content = locale === 'zh' ? '钟伟洪，四川农业大学本科生。研究兴趣包括具身智能、视频生成与计算机视觉。' : 'Weihong Zhong (钟伟洪), undergraduate at Sichuan Agricultural University. Research interests in embodied intelligence, video generation, and computer vision.';
    try { localStorage.setItem('weihong-locale', locale); } catch (_) {}
  }
  toggle.addEventListener('click', () => setLocale(locale === 'en' ? 'zh' : 'en'));
  setLocale(locale);

})();

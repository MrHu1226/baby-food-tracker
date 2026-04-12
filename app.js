(function () {
  const STORAGE_KEY = "baby-food-tracker-v1";
  const BACKUP_SCHEMA_VERSION = 1;
  const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];
  const SLOT_KEYS = ["morning", "afternoon", "evening"];
  const SLOT_LABELS = {
    morning: "上午",
    afternoon: "下午",
    evening: "晚间",
  };
  const CATEGORY_RULES = {
    grains: {
      label: "谷物主食",
      keywords: ["米粉", "小米", "米粥", "粥", "面", "面条", "麦", "燕麦", "米饭", "馒头"],
    },
    vegetables: {
      label: "蔬菜",
      keywords: [
        "南瓜",
        "西兰花",
        "菠菜",
        "胡萝卜",
        "山药",
        "番茄",
        "土豆",
        "红薯",
        "玉米",
        "白菜",
        "青菜",
        "芦笋",
        "西葫芦",
      ],
    },
    fruits: {
      label: "水果",
      keywords: ["苹果", "香蕉", "梨", "牛油果", "蓝莓", "火龙果", "桃", "橙", "草莓"],
    },
    proteins: {
      label: "蛋白质",
      keywords: [
        "鸡肉",
        "猪肉",
        "牛肉",
        "鱼",
        "虾",
        "肝",
        "蛋黄",
        "鸡蛋",
        "豆腐",
        "三文鱼",
        "鳕鱼",
        "牛油果蛋",
      ],
    },
    dairy: {
      label: "奶制品",
      keywords: ["酸奶", "奶酪", "芝士", "配方奶", "母乳", "奶"],
    },
    allergen: {
      label: "易致敏食材尝试",
      keywords: ["鸡蛋", "蛋黄", "鱼", "虾", "花生", "芝麻", "牛奶", "酸奶", "小麦", "豆腐"],
    },
  };
  const AGE_GUIDES = {
    6: {
      stage: "6月龄",
      focus: "先建立规律尝试，从高铁米粉和单一泥糊开始。",
      feeding: "每天 1 到 2 次辅食，奶仍然是主角。",
      texture: "细腻泥糊、单一食材、少量递增。",
      foods: ["高铁米粉", "南瓜泥", "土豆泥", "西兰花泥", "苹果泥", "梨泥"],
      tips: [
        "每次新增一种食材，连续观察 3 天。",
        "上午优先尝试新食材，方便观察过敏和肠胃反应。",
        "不加盐、糖和蜂蜜。",
      ],
      targets: { proteinSlots: 4, fruitSlots: 6, vegetableSlots: 10 },
    },
    7: {
      stage: "7月龄",
      focus: "继续扩大食材种类，开始增加根茎类和基础蛋白。",
      feeding: "每天 2 次辅食，可以开始形成上午和下午节奏。",
      texture: "细泥到稍稠泥糊，逐步增加颗粒感。",
      foods: ["南瓜泥", "山药泥", "胡萝卜泥", "鸡肉泥", "蛋黄泥", "牛油果泥"],
      tips: [
        "可以在米粉中搭配蔬菜泥或肉泥，但每次新增仍要单独观察。",
        "保持 600 到 800ml 奶量，辅食先于奶或奶后固定一个节奏即可。",
        "开始记录宝宝对口感和食材的接受度。",
      ],
      targets: { proteinSlots: 6, fruitSlots: 8, vegetableSlots: 12 },
    },
    8: {
      stage: "8月龄",
      focus: "增加肉类和谷物搭配，练习吞咽小颗粒。",
      feeding: "每天 2 次辅食，逐步向 2 次正餐靠近。",
      texture: "厚泥、细颗粒、软烂小碎粒。",
      foods: ["猪肉泥", "牛肉泥", "番茄面", "红薯小米糊", "香蕉燕麦糊", "菠菜泥"],
      tips: [
        "优先保证铁来源，肉类可以开始稳定出现。",
        "蔬菜和谷物搭配，减少一直只吃米粉的单一结构。",
        "注意水分补充，观察便便状态。",
      ],
      targets: { proteinSlots: 8, fruitSlots: 8, vegetableSlots: 12 },
    },
    9: {
      stage: "9月龄",
      focus: "开始过渡到碎末状和软烂小块，丰富蛋白来源。",
      feeding: "每天 2 到 3 次辅食，接近三餐节奏。",
      texture: "碎末、软烂小块、可压碎小颗粒。",
      foods: ["鸡肝泥", "鳕鱼泥", "猪肉松", "蔬菜粒面", "土豆牛肉泥", "紫薯粥"],
      tips: [
        "逐步增加手指食物意识，但首版记录仍建议从主食和泥糊开始记。",
        "可以安排蛋、鱼、红肉轮换，避免蛋白来源过窄。",
        "月末复盘时重点看肉类和蔬菜是否够稳定。",
      ],
      targets: { proteinSlots: 10, fruitSlots: 8, vegetableSlots: 14 },
    },
    10: {
      stage: "10月龄",
      focus: "向家庭餐过渡，开始建立更完整的一日多餐结构。",
      feeding: "每天 3 次辅食，奶逐步作为补充。",
      texture: "软饭、碎面、可咀嚼小块。",
      foods: ["软饭", "碎碎面", "豆腐蒸蛋", "番茄牛肉碎", "南瓜粥", "西葫芦鸡肉粒"],
      tips: [
        "鼓励更多自我进食，但仍保持少油少盐。",
        "食材可以开始组合，但结构上尽量包含谷物、蔬菜、蛋白。",
        "复盘时看是否还有长期缺失的类别。",
      ],
      targets: { proteinSlots: 12, fruitSlots: 10, vegetableSlots: 16 },
    },
    11: {
      stage: "11月龄",
      focus: "强化多样性和规律感，逐步接近家庭餐。",
      feeding: "每天 3 次辅食，可加 1 次水果加餐。",
      texture: "软烂小块、条状、易抓握手指食物。",
      foods: ["肉末粥", "番茄鸡蛋面", "西兰花土豆饼", "虾泥豆腐", "牛肉末软饭", "香蕉松饼"],
      tips: [
        "继续保持高铁食物摄入频率。",
        "不要因为宝宝喜欢某一种，就长期只保留少数食材。",
        "注意全天结构是否更接近早餐、午餐、晚餐加加餐。",
      ],
      targets: { proteinSlots: 12, fruitSlots: 10, vegetableSlots: 16 },
    },
    12: {
      stage: "12月龄",
      focus: "从辅食月历过渡到幼儿饮食节奏，强调规律和家常化。",
      feeding: "每天 3 餐加 1 到 2 次加餐。",
      texture: "软饭、小块、接近家庭餐口感。",
      foods: ["家常软饭", "蔬菜肉末面", "三文鱼土豆饼", "豆腐青菜汤面", "鸡蛋蔬菜羹", "牛肉番茄饭"],
      tips: [
        "重点从单一追踪转向一整天结构是否均衡。",
        "继续少盐少糖，饮食口味以天然食材为主。",
        "月末分析要看规律性和食材多样性，而不只是次数。",
      ],
      targets: { proteinSlots: 14, fruitSlots: 10, vegetableSlots: 18 },
    },
  };
  const FALLBACK_GUIDE = {
    stage: "12月龄以上",
    focus: "逐步过渡到更完整的家庭餐节奏。",
    feeding: "每天 3 餐加 1 到 2 次加餐。",
    texture: "软饭、小块、易咀嚼。",
    foods: ["软饭", "面", "蔬菜肉末", "鸡蛋", "豆腐", "鱼肉"],
    tips: [
      "结构上保证主食、蔬菜、蛋白都能出现。",
      "继续观察过敏与消化情况。",
      "少盐少糖，避免重口味加工食物。",
    ],
    targets: { proteinSlots: 14, fruitSlots: 10, vegetableSlots: 18 },
  };

  const state = loadState();
  const elements = bindElements();

  renderAll();
  attachEvents();

  function bindElements() {
    return {
      birthDate: document.getElementById("birth-date"),
      profileSummary: document.getElementById("profile-summary"),
      currentMonthLabel: document.getElementById("current-month-label"),
      monthAgeLabel: document.getElementById("month-age-label"),
      monthProgress: document.getElementById("month-progress"),
      backupSummary: document.getElementById("backup-summary"),
      backupStatus: document.getElementById("backup-status"),
      exportData: document.getElementById("export-data"),
      importData: document.getElementById("import-data"),
      importFile: document.getElementById("import-file"),
      guidance: document.getElementById("monthly-guidance"),
      analysis: document.getElementById("monthly-analysis"),
      calendarGrid: document.getElementById("calendar-grid"),
      selectedDayTitle: document.getElementById("selected-day-title"),
      slotMorning: document.getElementById("slot-morning"),
      slotAfternoon: document.getElementById("slot-afternoon"),
      slotEvening: document.getElementById("slot-evening"),
      slotNotes: document.getElementById("slot-notes"),
      saveDay: document.getElementById("save-day"),
      clearDay: document.getElementById("clear-day"),
      prevMonth: document.getElementById("prev-month"),
      nextMonth: document.getElementById("next-month"),
      shareButton: document.getElementById("share-button"),
      shareDialog: document.getElementById("share-dialog"),
      sharePreview: document.getElementById("share-preview"),
      downloadImage: document.getElementById("download-image"),
      nativeShare: document.getElementById("native-share"),
      closeShare: document.getElementById("close-share"),
    };
  }

  function loadState() {
    const fallbackMonth = getMonthKey(new Date());
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          profile: { birthDate: "" },
          selectedMonth: fallbackMonth,
          activeDate: formatDateKey(new Date()),
          records: {},
        };
      }
      const parsed = JSON.parse(raw);
      return {
        profile: { birthDate: parsed.profile?.birthDate || "" },
        selectedMonth: parsed.selectedMonth || fallbackMonth,
        activeDate: parsed.activeDate || firstDayOfMonthKey(parsed.selectedMonth || fallbackMonth),
        records: parsed.records || {},
      };
    } catch (error) {
      return {
        profile: { birthDate: "" },
        selectedMonth: fallbackMonth,
        activeDate: formatDateKey(new Date()),
        records: {},
      };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function attachEvents() {
    elements.birthDate.value = state.profile.birthDate;
    elements.birthDate.addEventListener("change", function (event) {
      state.profile.birthDate = event.target.value;
      saveState();
      renderAll();
    });

    elements.prevMonth.addEventListener("click", function () {
      state.selectedMonth = shiftMonthKey(state.selectedMonth, -1);
      syncActiveDateToMonth();
      saveState();
      renderAll();
    });

    elements.nextMonth.addEventListener("click", function () {
      state.selectedMonth = shiftMonthKey(state.selectedMonth, 1);
      syncActiveDateToMonth();
      saveState();
      renderAll();
    });

    elements.saveDay.addEventListener("click", saveCurrentDay);
    elements.clearDay.addEventListener("click", clearCurrentDay);
    elements.shareButton.addEventListener("click", openShareDialog);
    elements.exportData.addEventListener("click", exportBackupData);
    elements.importData.addEventListener("click", function () {
      elements.importFile.click();
    });
    elements.importFile.addEventListener("change", importBackupData);
    elements.downloadImage.addEventListener("click", downloadShareImage);
    elements.nativeShare.addEventListener("click", shareImageNatively);
    elements.closeShare.addEventListener("click", function () {
      elements.shareDialog.close();
    });
  }

  function syncActiveDateToMonth() {
    const monthPrefix = state.selectedMonth + "-";
    if (!state.activeDate || !state.activeDate.startsWith(monthPrefix)) {
      state.activeDate = firstDayOfMonthKey(state.selectedMonth);
    }
  }

  function renderAll() {
    syncActiveDateToMonth();
    renderProfile();
    renderMonthHeader();
    renderBackup();
    renderGuidance();
    renderCalendar();
    renderEditor();
    renderAnalysis();
  }

  function renderProfile() {
    const birthDate = state.profile.birthDate;
    if (!birthDate) {
      elements.profileSummary.innerHTML =
        "<strong>还没录入出生日期</strong><span>录入后会自动计算当前月龄和每月建议。</span>";
      return;
    }
    const today = new Date();
    const birth = parseDateKey(birthDate);
    const months = monthsBetween(birth, today);
    const days = daysBetweenWithinMonth(birth, today);
    elements.profileSummary.innerHTML =
      "<strong>当前约 " +
      Math.max(months, 0) +
      " 月龄</strong><span>" +
      birthDate +
      " 出生，当前已过 " +
      Math.max(days, 0) +
      " 天到下一个整月龄节点。</span>";
  }

  function renderMonthHeader() {
    const monthDate = parseMonthKey(state.selectedMonth);
    const range = getAgeRangeForMonth(state.selectedMonth, state.profile.birthDate);
    const stats = getMonthStats(state.selectedMonth);
    elements.currentMonthLabel.textContent = formatMonthLabel(monthDate);
    elements.monthAgeLabel.textContent = range.label;
    elements.monthProgress.innerHTML =
      "<strong>" +
      stats.recordedDays +
      " 天已记录</strong><span>共 " +
      stats.filledSlots +
      " 个时段，完成率 " +
      stats.completion +
      "%</span>";
  }

  function renderBackup() {
    const recordDates = Object.keys(state.records).sort();
    const firstRecord = recordDates[0] || "还没有记录";
    const lastRecord = recordDates[recordDates.length - 1] || "还没有记录";
    elements.backupSummary.innerHTML =
      "<strong>共 " +
      recordDates.length +
      " 天记录可备份</strong><span>范围：" +
      firstRecord +
      " 到 " +
      lastRecord +
      "。导出后可在未来 App 版继续导入。</span>";
  }

  function renderGuidance() {
    const range = getAgeRangeForMonth(state.selectedMonth, state.profile.birthDate);
    const guidance = buildGuidance(range);
    elements.guidance.innerHTML = guidance
      .map(function (item) {
        return (
          '<article class="tip-card">' +
          "<h3>" +
          item.title +
          "</h3>" +
          item.body +
          "</article>"
        );
      })
      .join("");
  }

  function renderCalendar() {
    const monthDate = parseMonthKey(state.selectedMonth);
    const year = monthDate.getFullYear();
    const monthIndex = monthDate.getMonth();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const todayKey = formatDateKey(new Date());
    const cards = [];

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, monthIndex, day);
      const dateKey = formatDateKey(date);
      const record = state.records[dateKey] || {};
      const classes = ["day-card"];
      if (dateKey === state.activeDate) {
        classes.push("active");
      }
      if (dateKey === todayKey) {
        classes.push("today");
      }
      if (!hasRecordContent(record)) {
        classes.push("empty-slot");
      }

      cards.push(
        '<button class="' +
          classes.join(" ") +
          '" data-date="' +
          dateKey +
          '">' +
          '<div class="day-number-row"><span>' +
          day +
          '日</span><span class="weekday-tag">周' +
          WEEKDAYS[date.getDay()] +
          "</span></div>" +
          '<div class="slot-summary">' +
          renderSlotSummary("上午", record.morning) +
          renderSlotSummary("下午", record.afternoon) +
          renderSlotSummary("晚间", record.evening) +
          "</div>" +
          "</button>"
      );
    }

    elements.calendarGrid.innerHTML = cards.join("");
    Array.from(elements.calendarGrid.querySelectorAll("[data-date]")).forEach(function (button) {
      button.addEventListener("click", function () {
        state.activeDate = button.dataset.date;
        saveState();
        renderCalendar();
        renderEditor();
      });
    });
  }

  function renderSlotSummary(label, value) {
    const safeValue = value ? shorten(value, 16) : "未记录";
    return '<div class="slot-line"><span>' + label + "</span>" + escapeHtml(safeValue) + "</div>";
  }

  function renderEditor() {
    const date = parseDateKey(state.activeDate);
    const record = state.records[state.activeDate] || {};
    elements.selectedDayTitle.textContent =
      state.activeDate + " · 周" + WEEKDAYS[date.getDay()];
    elements.slotMorning.value = record.morning || "";
    elements.slotAfternoon.value = record.afternoon || "";
    elements.slotEvening.value = record.evening || "";
    elements.slotNotes.value = record.notes || "";
  }

  function renderAnalysis() {
    const analysis = buildAnalysis(state.selectedMonth, state.profile.birthDate);
    elements.analysis.innerHTML = analysis
      .map(function (item) {
        return (
          '<article class="analysis-card">' +
          "<h3>" +
          item.title +
          "</h3>" +
          item.body +
          "</article>"
        );
      })
      .join("");
  }

  function saveCurrentDay() {
    const nextRecord = {
      morning: elements.slotMorning.value.trim(),
      afternoon: elements.slotAfternoon.value.trim(),
      evening: elements.slotEvening.value.trim(),
      notes: elements.slotNotes.value.trim(),
    };
    if (hasRecordContent(nextRecord)) {
      state.records[state.activeDate] = nextRecord;
    } else {
      delete state.records[state.activeDate];
    }
    saveState();
    setBackupStatus("今天的记录已保存，建议定期导出 JSON 备份。");
    renderMonthHeader();
    renderBackup();
    renderCalendar();
    renderAnalysis();
  }

  function clearCurrentDay() {
    delete state.records[state.activeDate];
    saveState();
    setBackupStatus("当天记录已清空。");
    renderMonthHeader();
    renderBackup();
    renderCalendar();
    renderEditor();
    renderAnalysis();
  }

  function exportBackupData() {
    const payload = {
      schemaVersion: BACKUP_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      app: "baby-food-tracker",
      data: {
        profile: { birthDate: state.profile.birthDate || "" },
        selectedMonth: state.selectedMonth,
        activeDate: state.activeDate,
        records: state.records,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const fileStamp = formatDateKey(new Date());
    link.href = url;
    link.download = "baby-food-backup-" + fileStamp + ".json";
    link.click();
    URL.revokeObjectURL(url);
    setBackupStatus("备份文件已导出。后续 App 版可以继续导入这份 JSON。");
  }

  async function importBackupData(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const nextState = normalizeImportedState(parsed);
      if (!nextState) {
        throw new Error("invalid-backup");
      }

      const shouldReplace = window.confirm(
        "导入备份会覆盖当前浏览器里的出生日期、当前月份和所有记录，是否继续？"
      );
      if (!shouldReplace) {
        setBackupStatus("已取消导入，当前数据保持不变。");
        return;
      }

      state.profile = nextState.profile;
      state.selectedMonth = nextState.selectedMonth;
      state.activeDate = nextState.activeDate;
      state.records = nextState.records;
      saveState();
      elements.birthDate.value = state.profile.birthDate;
      renderAll();
      setBackupStatus("备份导入成功。现在这份数据后续也可以继续迁移到 App。");
    } catch (error) {
      setBackupStatus("导入失败：文件格式不对，或不是这个辅食月历导出的 JSON。");
    } finally {
      elements.importFile.value = "";
    }
  }

  function normalizeImportedState(parsed) {
    const source = parsed && parsed.data ? parsed.data : parsed;
    if (!source || typeof source !== "object") {
      return null;
    }

    const normalized = {
      profile: { birthDate: "" },
      selectedMonth: getMonthKey(new Date()),
      activeDate: formatDateKey(new Date()),
      records: {},
    };

    if (source.profile && typeof source.profile.birthDate === "string") {
      normalized.profile.birthDate = source.profile.birthDate;
    }
    if (typeof source.selectedMonth === "string" && /^\d{4}-\d{2}$/.test(source.selectedMonth)) {
      normalized.selectedMonth = source.selectedMonth;
    }
    if (typeof source.activeDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(source.activeDate)) {
      normalized.activeDate = source.activeDate;
    } else {
      normalized.activeDate = firstDayOfMonthKey(normalized.selectedMonth);
    }
    if (source.records && typeof source.records === "object") {
      Object.keys(source.records).forEach(function (dateKey) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
          return;
        }
        const record = source.records[dateKey];
        if (!record || typeof record !== "object") {
          return;
        }
        normalized.records[dateKey] = {
          morning: typeof record.morning === "string" ? record.morning : "",
          afternoon: typeof record.afternoon === "string" ? record.afternoon : "",
          evening: typeof record.evening === "string" ? record.evening : "",
          notes: typeof record.notes === "string" ? record.notes : "",
        };
      });
    }

    return normalized;
  }

  function setBackupStatus(message) {
    elements.backupStatus.textContent = message;
  }

  function buildGuidance(range) {
    if (!state.profile.birthDate) {
      return [
        {
          title: "先录出生日期",
          body:
            '<p class="muted">录入后会按照实际月龄给出建议。如果宝宝还未满 6 月龄，页面会提醒继续以奶为主。</p>',
        },
      ];
    }

    if (range.startAge < 6 && range.endAge < 6) {
      return [
        {
          title: "当前还未到 6 月龄",
          body:
            '<p class="muted">首版 app 以 6 月龄开始的辅食月历为核心。当前月份建议继续以母乳或配方奶为主，辅食开启请结合儿保或医生建议。</p>',
        },
      ];
    }

    const guide = getGuide(Math.max(range.startAge, 6));
    const extraGuide = range.endAge > range.startAge ? getGuide(Math.max(range.endAge, 6)) : null;
    const ageText =
      range.startAge < 6 && range.endAge >= 6
        ? "本月会进入 6 月龄"
        : range.startAge === range.endAge
          ? guide.stage
          : guide.stage + " 到 " + extraGuide.stage;

    const cards = [
      {
        title: "本月核心节奏",
        body:
          "<ul class=\"tip-list\">" +
          "<li>月龄区间：" +
          ageText +
          "</li>" +
          "<li>" +
          guide.focus +
          "</li>" +
          "<li>" +
          guide.feeding +
          "</li>" +
          "<li>建议口感：" +
          guide.texture +
          "</li>" +
          "</ul>",
      },
      {
        title: "建议优先尝试",
        body:
          '<div class="chip-row">' +
          uniqueList(guide.foods.concat(extraGuide ? extraGuide.foods : [])).map(renderChip).join("") +
          "</div>",
      },
      {
        title: "开始记录时重点看什么",
        body:
          "<ul class=\"tip-list\">" +
          uniqueList(guide.tips.concat(extraGuide ? extraGuide.tips : [])).map(renderListItem).join("") +
          "</ul>",
      },
    ];
    return cards;
  }

  function buildAnalysis(monthKey, birthDate) {
    const range = getAgeRangeForMonth(monthKey, birthDate);
    const stats = getMonthStats(monthKey);
    const tokens = analyzeMonthRecords(monthKey);
    const guide = getGuide(Math.max(range.endAge, 6));
    const stageTitle = stats.isPastMonth ? "月末复盘" : "阶段性分析";

    if (!birthDate) {
      return [
        {
          title: "还缺出生日期",
          body:
            '<p class="muted">先录出生日期，分析才会对应该月龄。首版分析会根据月龄目标和记录频率给出提示。</p>',
        },
      ];
    }

    if (stats.recordedDays === 0) {
      return [
        {
          title: "这个月还没有记录",
          body:
            '<p class="muted">开始记录后，这里会统计当天分时输入的食材类别、记录天数和多样性，并给出下月衔接建议。</p>',
        },
      ];
    }

    const summaryBody =
      '<div class="summary-grid">' +
      renderSummaryCard("记录天数", stats.recordedDays + " / " + stats.daysInMonth) +
      renderSummaryCard("填写时段", String(stats.filledSlots)) +
      renderSummaryCard("食材多样性", tokens.uniqueFoods.length + " 种") +
      "</div>";

    const categoryList = Object.keys(CATEGORY_RULES)
      .filter(function (key) {
        return key !== "allergen";
      })
      .map(function (key) {
        return (
          "<li>" +
          CATEGORY_RULES[key].label +
          "：" +
          tokens.categoryCounts[key] +
          " 次</li>"
        );
      })
      .join("");

    const insightLines = [];
    if (tokens.categoryCounts.proteins < guide.targets.proteinSlots) {
      insightLines.push("蛋白质类记录偏少，下个月可以更稳定地安排肉泥、蛋黄、豆腐或鱼类轮换。");
    } else {
      insightLines.push("蛋白质类出现频率已经有基础，可以继续轮换红肉、蛋、鱼，避免只吃一种。");
    }
    if (tokens.categoryCounts.vegetables < guide.targets.vegetableSlots) {
      insightLines.push("蔬菜类记录不足，建议把南瓜、山药、菠菜、西兰花等分散到更多天。");
    } else {
      insightLines.push("蔬菜摄入记录相对稳定，下一阶段可以丰富颜色和品种。");
    }
    if (tokens.categoryCounts.fruits < guide.targets.fruitSlots) {
      insightLines.push("水果类可以适当补充到加餐时段，但仍然不要替代主餐和奶。");
    }
    if (tokens.categoryCounts.grains === 0) {
      insightLines.push("主食谷物几乎没有记录，首版建议仍然以高铁米粉、粥、面等做基础。");
    }
    if (tokens.categoryCounts.allergen === 0 && range.endAge >= 7) {
      insightLines.push("本月几乎没有记录常见致敏食材尝试，如需引入请按医生建议单独观察。");
    }

    const nextMonthGuide = getGuide(Math.max(range.endAge + 1, 6));
    const nextMonthBody =
      "<ul class=\"analysis-list\">" +
      "<li>下月可重点衔接：" +
      nextMonthGuide.focus +
      "</li>" +
      "<li>推荐开始准备：" +
      nextMonthGuide.foods.slice(0, 4).join("、") +
      "</li>" +
      "<li>下月节奏建议：" +
      nextMonthGuide.feeding +
      "</li>" +
      "</ul>";

    return [
      {
        title: stageTitle,
        body: summaryBody,
      },
      {
        title: "构成统计",
        body: "<ul class=\"analysis-list\">" + categoryList + "</ul>",
      },
      {
        title: "本月判断",
        body:
          "<ul class=\"analysis-list\">" +
          insightLines.map(renderListItem).join("") +
          "</ul>",
      },
      {
        title: "下月衔接建议",
        body: nextMonthBody,
      },
    ];
  }

  function analyzeMonthRecords(monthKey) {
    const monthRecords = Object.keys(state.records)
      .filter(function (dateKey) {
        return dateKey.startsWith(monthKey + "-");
      })
      .map(function (dateKey) {
        return state.records[dateKey];
      });

    const categoryCounts = {
      grains: 0,
      vegetables: 0,
      fruits: 0,
      proteins: 0,
      dairy: 0,
      allergen: 0,
    };
    const uniqueFoods = new Set();

    monthRecords.forEach(function (record) {
      SLOT_KEYS.concat("notes").forEach(function (slotKey) {
        const text = record[slotKey];
        if (!text) {
          return;
        }
        Object.keys(CATEGORY_RULES).forEach(function (categoryKey) {
          CATEGORY_RULES[categoryKey].keywords.forEach(function (keyword) {
            if (text.indexOf(keyword) !== -1) {
              categoryCounts[categoryKey] += 1;
              uniqueFoods.add(keyword);
            }
          });
        });
      });
    });

    return {
      categoryCounts: categoryCounts,
      uniqueFoods: Array.from(uniqueFoods),
    };
  }

  function getMonthStats(monthKey) {
    const monthDate = parseMonthKey(monthKey);
    const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
    let recordedDays = 0;
    let filledSlots = 0;

    Object.keys(state.records).forEach(function (dateKey) {
      if (!dateKey.startsWith(monthKey + "-")) {
        return;
      }
      const record = state.records[dateKey];
      if (hasRecordContent(record)) {
        recordedDays += 1;
      }
      SLOT_KEYS.forEach(function (key) {
        if (record[key]) {
          filledSlots += 1;
        }
      });
    });

    const now = new Date();
    const currentMonth = getMonthKey(now);
    return {
      recordedDays: recordedDays,
      filledSlots: filledSlots,
      daysInMonth: daysInMonth,
      completion: Math.round((recordedDays / daysInMonth) * 100),
      isPastMonth: monthKey < currentMonth,
    };
  }

  function getAgeRangeForMonth(monthKey, birthDate) {
    if (!birthDate) {
      return { startAge: 0, endAge: 0, label: "录入出生日期后显示实际月龄" };
    }
    const birth = parseDateKey(birthDate);
    const monthStart = parseMonthKey(monthKey);
    const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0);
    const startAge = monthsBetween(birth, monthStart);
    const endAge = monthsBetween(birth, monthEnd);
    if (startAge < 0 && endAge < 0) {
      return { startAge: startAge, endAge: endAge, label: "该月份早于出生日期" };
    }
    if (startAge === endAge) {
      return { startAge: startAge, endAge: endAge, label: "本月对应约 " + Math.max(startAge, 0) + " 月龄" };
    }
    return {
      startAge: startAge,
      endAge: endAge,
      label: "本月跨越 " + Math.max(startAge, 0) + " 到 " + Math.max(endAge, 0) + " 月龄",
    };
  }

  function getGuide(age) {
    if (AGE_GUIDES[age]) {
      return AGE_GUIDES[age];
    }
    if (age > 12) {
      return FALLBACK_GUIDE;
    }
    return AGE_GUIDES[6];
  }

  function openShareDialog() {
    buildShareImage()
      .then(function (imageData) {
        state.latestShare = imageData;
        elements.sharePreview.src = imageData.dataUrl;
        elements.shareDialog.showModal();
      })
      .catch(function () {
        alert("分享图片生成失败，请先保存当天记录后再试。");
      });
  }

  function downloadShareImage() {
    if (!state.latestShare) {
      return;
    }
    const link = document.createElement("a");
    link.href = state.latestShare.dataUrl;
    link.download = state.latestShare.fileName;
    link.click();
  }

  async function shareImageNatively() {
    if (!state.latestShare) {
      return;
    }
    if (!navigator.share || !navigator.canShare) {
      alert("当前浏览器不支持系统分享，请先下载图片。");
      return;
    }

    try {
      const file = await dataUrlToFile(state.latestShare.dataUrl, state.latestShare.fileName);
      if (!navigator.canShare({ files: [file] })) {
        alert("当前浏览器暂不支持图片文件分享，请先下载图片。");
        return;
      }
      await navigator.share({
        title: state.latestShare.title,
        files: [file],
      });
    } catch (error) {
      alert("分享未完成，请改用下载图片。");
    }
  }

  async function buildShareImage() {
    const monthKey = state.selectedMonth;
    const monthDate = parseMonthKey(monthKey);
    const monthStats = getMonthStats(monthKey);
    const range = getAgeRangeForMonth(monthKey, state.profile.birthDate);
    const guide = getGuide(Math.max(range.startAge, 6));
    const analysis = analyzeMonthRecords(monthKey);
    const records = getShareRecords(monthKey);
    const width = 1240;
    const padding = 60;
    const headerHeight = 220;
    const tipsHeight = 240;
    const dayBlockHeight = Math.max(280, records.length * 84 + 60);
    const footerHeight = 240;
    const height = padding * 2 + headerHeight + tipsHeight + dayBlockHeight + footerHeight;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    drawBackground(ctx, width, height);
    drawRoundedPanel(ctx, 36, 36, width - 72, height - 72, 40, "rgba(255, 252, 248, 0.94)");

    ctx.fillStyle = "#d8592a";
    ctx.font = "700 26px 'PingFang SC', sans-serif";
    ctx.fillText("宝宝辅食月历", padding, 98);

    ctx.fillStyle = "#2f1a13";
    ctx.font = "800 64px 'PingFang SC', sans-serif";
    ctx.fillText(formatMonthLabel(monthDate), padding, 174);

    ctx.fillStyle = "#7a5d4f";
    ctx.font = "500 28px 'PingFang SC', sans-serif";
    const profileText = state.profile.birthDate
      ? "出生日期 " + state.profile.birthDate + " · " + range.label
      : "未录出生日期";
    ctx.fillText(profileText, padding, 214);

    drawStatBubble(ctx, width - 350, 92, 250, 90, "已记录天数", String(monthStats.recordedDays));
    drawStatBubble(ctx, width - 350, 198, 250, 90, "食材种类", String(analysis.uniqueFoods.length));

    const tipsTop = padding + headerHeight;
    drawSectionTitle(ctx, padding, tipsTop, "本月建议");
    drawBulletText({
      ctx: ctx,
      x: padding,
      y: tipsTop + 42,
      width: width - padding * 2,
      lineHeight: 38,
      items: [
        guide.focus,
        guide.feeding,
        "建议口感：" + guide.texture,
        "推荐可尝试：" + guide.foods.slice(0, 6).join("、"),
      ],
    });

    const recordsTop = tipsTop + tipsHeight;
    drawSectionTitle(ctx, padding, recordsTop, "每日记录");
    let cursorY = recordsTop + 34;
    records.forEach(function (record, index) {
      const blockHeight = 70;
      drawRoundedPanel(
        ctx,
        padding,
        cursorY,
        width - padding * 2,
        blockHeight,
        22,
        index % 2 === 0 ? "rgba(255, 244, 235, 0.78)" : "rgba(255, 251, 246, 0.9)"
      );
      ctx.fillStyle = "#2f1a13";
      ctx.font = "800 28px 'PingFang SC', sans-serif";
      ctx.fillText(record.day, padding + 20, cursorY + 42);

      ctx.fillStyle = "#7a5d4f";
      ctx.font = "600 22px 'PingFang SC', sans-serif";
      const line = [
        "上午：" + (record.morning || "未记"),
        "下午：" + (record.afternoon || "未记"),
        "晚间：" + (record.evening || "未记"),
      ].join("    ");
      drawWrappedLine(ctx, line, padding + 130, cursorY + 30, width - padding * 2 - 160, 28);
      cursorY += 84;
    });

    const footerTop = height - footerHeight - padding;
    drawSectionTitle(ctx, padding, footerTop, "月末分析");
    drawBulletText({
      ctx: ctx,
      x: padding,
      y: footerTop + 42,
      width: width - padding * 2,
      lineHeight: 36,
      items: buildShareInsights(analysis, guide, monthStats),
    });

    ctx.fillStyle = "#b98368";
    ctx.font = "500 20px 'PingFang SC', sans-serif";
    ctx.fillText("首版原型 · 数据仅保存在当前浏览器", padding, height - 40);

    return {
      dataUrl: canvas.toDataURL("image/png"),
      fileName: monthKey + "-baby-food-share.png",
      title: formatMonthLabel(monthDate) + "辅食月历",
    };
  }

  function buildShareInsights(analysis, guide, monthStats) {
    const insights = [
      "本月共记录 " + monthStats.recordedDays + " 天，填写 " + monthStats.filledSlots + " 个时段。",
      "已出现食材约 " + analysis.uniqueFoods.length + " 种。",
    ];
    if (analysis.categoryCounts.proteins < guide.targets.proteinSlots) {
      insights.push("蛋白质记录偏少，下个月继续补强肉泥、蛋黄、豆腐或鱼类。");
    } else {
      insights.push("蛋白质类记录已有基础，可继续做轮换。");
    }
    if (analysis.categoryCounts.vegetables < guide.targets.vegetableSlots) {
      insights.push("蔬菜记录仍可增加，建议让不同颜色蔬菜更稳定出现。");
    } else {
      insights.push("蔬菜记录较稳定，下个月可继续增加品种。");
    }
    return insights;
  }

  function getShareRecords(monthKey) {
    const monthDate = parseMonthKey(monthKey);
    const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
    const records = [];
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = formatDateKey(new Date(monthDate.getFullYear(), monthDate.getMonth(), day));
      const record = state.records[dateKey] || {};
      records.push({
        day: day + "日",
        morning: shorten(record.morning || "", 18),
        afternoon: shorten(record.afternoon || "", 18),
        evening: shorten(record.evening || "", 18),
      });
    }
    return records;
  }

  function drawBackground(ctx, width, height) {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#fff8f2");
    gradient.addColorStop(1, "#ffe8d7");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    const glowOne = ctx.createRadialGradient(180, 120, 10, 180, 120, 220);
    glowOne.addColorStop(0, "rgba(255, 213, 176, 0.95)");
    glowOne.addColorStop(1, "rgba(255, 213, 176, 0)");
    ctx.fillStyle = glowOne;
    ctx.fillRect(0, 0, width, height);

    const glowTwo = ctx.createRadialGradient(width - 180, 180, 10, width - 180, 180, 240);
    glowTwo.addColorStop(0, "rgba(255, 244, 199, 0.95)");
    glowTwo.addColorStop(1, "rgba(255, 244, 199, 0)");
    ctx.fillStyle = glowTwo;
    ctx.fillRect(0, 0, width, height);
  }

  function drawRoundedPanel(ctx, x, y, width, height, radius, fill) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawSectionTitle(ctx, x, y, text) {
    ctx.fillStyle = "#d8592a";
    ctx.font = "800 34px 'PingFang SC', sans-serif";
    ctx.fillText(text, x, y + 18);
  }

  function drawStatBubble(ctx, x, y, width, height, label, value) {
    drawRoundedPanel(ctx, x, y, width, height, 26, "rgba(255, 240, 230, 0.95)");
    ctx.fillStyle = "#7a5d4f";
    ctx.font = "600 22px 'PingFang SC', sans-serif";
    ctx.fillText(label, x + 20, y + 34);
    ctx.fillStyle = "#2f1a13";
    ctx.font = "800 34px 'PingFang SC', sans-serif";
    ctx.fillText(value, x + 20, y + 74);
  }

  function drawBulletText(options) {
    const ctx = options.ctx;
    let currentY = options.y;
    ctx.fillStyle = "#2f1a13";
    ctx.font = "500 28px 'PingFang SC', sans-serif";
    options.items.forEach(function (item) {
      const lines = wrapText(ctx, "• " + item, options.width);
      lines.forEach(function (line) {
        ctx.fillText(line, options.x, currentY);
        currentY += options.lineHeight;
      });
    });
  }

  function drawWrappedLine(ctx, text, x, y, width, lineHeight) {
    const lines = wrapText(ctx, text, width);
    lines.slice(0, 2).forEach(function (line, index) {
      ctx.fillText(line, x, y + index * lineHeight);
    });
  }

  function wrapText(ctx, text, width) {
    const chars = text.split("");
    const lines = [];
    let current = "";
    chars.forEach(function (char) {
      const trial = current + char;
      if (ctx.measureText(trial).width > width && current) {
        lines.push(current);
        current = char;
      } else {
        current = trial;
      }
    });
    if (current) {
      lines.push(current);
    }
    return lines;
  }

  function renderSummaryCard(label, value) {
    return (
      '<div class="summary-card"><span class="muted">' +
      label +
      "</span><strong>" +
      value +
      "</strong></div>"
    );
  }

  function renderChip(food) {
    return '<span class="chip">' + escapeHtml(food) + "</span>";
  }

  function renderListItem(text) {
    return "<li>" + escapeHtml(text) + "</li>";
  }

  function uniqueList(list) {
    return Array.from(new Set(list));
  }

  function hasRecordContent(record) {
    if (!record) {
      return false;
    }
    return Boolean(record.morning || record.afternoon || record.evening || record.notes);
  }

  function getMonthKey(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1);
  }

  function firstDayOfMonthKey(monthKey) {
    return monthKey + "-01";
  }

  function parseMonthKey(monthKey) {
    const parts = monthKey.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, 1);
  }

  function shiftMonthKey(monthKey, offset) {
    const date = parseMonthKey(monthKey);
    date.setMonth(date.getMonth() + offset);
    return getMonthKey(date);
  }

  function formatMonthLabel(date) {
    return date.getFullYear() + "年" + (date.getMonth() + 1) + "月";
  }

  function formatDateKey(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  function parseDateKey(dateKey) {
    const parts = String(dateKey).split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function monthsBetween(startDate, endDate) {
    let months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());
    if (endDate.getDate() < startDate.getDate()) {
      months -= 1;
    }
    return months;
  }

  function daysBetweenWithinMonth(startDate, endDate) {
    const monthAnchor = new Date(endDate.getFullYear(), endDate.getMonth(), startDate.getDate());
    const anchor = monthAnchor <= endDate
      ? monthAnchor
      : new Date(endDate.getFullYear(), endDate.getMonth() - 1, startDate.getDate());
    return Math.floor((endDate.getTime() - anchor.getTime()) / 86400000);
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function shorten(text, maxLength) {
    if (!text || text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength - 1) + "…";
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  async function dataUrlToFile(dataUrl, fileName) {
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    return new File([blob], fileName, { type: blob.type });
  }
})();

(function () {
  'use strict';

  const STORAGE_KEY = 'sifang_menu_recipes_v2';
  const DATA_HASH_KEY = 'sifang_menu_recipes_data_hash_v2';
  const CATEGORY_ORDER = ['主菜', '汤菜', '辅菜', '主食'];

  // 全局状态
  const state = {
    recipes: [],
    activeTab: 'recipes',
    searchQuery: '',
    activeCategory: '全部',
    selectedIngredients: new Set(),
    ingSearchQuery: '',
    matchMode: 'smart', // 'smart' | 'all'
    ignoreSeasonings: true,
    showSub: false,
    showSeasonings: false,
    currentDetailId: null,
    checkedIngredients: {}, // { recipeId: Set<index> }
    doneSteps: {} // { recipeId: Set<index> }
  };

  // DOM 缓存
  const el = {
    totalRecipeCount: document.getElementById('totalRecipeCount'),
    btnOpenAdd: document.getElementById('btnOpenAdd'),
    btnEmptyAdd: document.getElementById('btnEmptyAdd'),
    btnManageAdd: document.getElementById('btnManageAdd'),

    recipeSearchInput: document.getElementById('recipeSearchInput'),
    clearRecipeSearch: document.getElementById('clearRecipeSearch'),
    categoryStrip: document.getElementById('categoryStrip'),
    quickIngBar: document.getElementById('quickIngBar'),
    recipeGrid: document.getElementById('recipeGrid'),
    recipeEmptyState: document.getElementById('recipeEmptyState'),

    ingSearchInput: document.getElementById('ingSearchInput'),
    clearIngSearch: document.getElementById('clearIngSearch'),
    selectedIngBar: document.getElementById('selectedIngBar'),
    selectedIngCount: document.getElementById('selectedIngCount'),
    btnClearSelectedIng: document.getElementById('btnClearSelectedIng'),
    selectedIngChips: document.getElementById('selectedIngChips'),
    modeSmart: document.getElementById('modeSmart'),
    modeAll: document.getElementById('modeAll'),
    ignoreSeasoningToggle: document.getElementById('ignoreSeasoningToggle'),
    mainIngCloud: document.getElementById('mainIngCloud'),
    subSection: document.getElementById('subSection'),
    subCountLabel: document.getElementById('subCountLabel'),
    btnToggleSub: document.getElementById('btnToggleSub'),
    subIngCloud: document.getElementById('subIngCloud'),
    seasoningSection: document.getElementById('seasoningSection'),
    seasoningCountLabel: document.getElementById('seasoningCountLabel'),
    btnToggleSeasonings: document.getElementById('btnToggleSeasonings'),
    seasoningIngCloud: document.getElementById('seasoningIngCloud'),
    matchResultsTitle: document.getElementById('matchResultsTitle'),
    matchResultsSub: document.getElementById('matchResultsSub'),
    matchResultsList: document.getElementById('matchResultsList'),

    statRecipes: document.getElementById('statRecipes'),
    statIngredients: document.getElementById('statIngredients'),
    statCategories: document.getElementById('statCategories'),
    topIngredientsList: document.getElementById('topIngredientsList'),
    btnExportJs: document.getElementById('btnExportJs'),
    btnExportJson: document.getElementById('btnExportJson'),
    btnImportJson: document.getElementById('btnImportJson'),
    importFileInput: document.getElementById('importFileInput'),
    btnResetDefault: document.getElementById('btnResetDefault'),

    navItems: document.querySelectorAll('.nav-item'),
    navIngBadge: document.getElementById('navIngBadge'),
    viewSections: {
      recipes: document.getElementById('view-recipes'),
      ingredients: document.getElementById('view-ingredients'),
      manage: document.getElementById('view-manage')
    },

    detailModal: document.getElementById('detailModal'),
    detailModalTitle: document.getElementById('detailModalTitle'),
    btnCloseDetail: document.getElementById('btnCloseDetail'),
    detailContent: document.getElementById('detailContent'),

    editorModal: document.getElementById('editorModal'),
    editorModalTitle: document.getElementById('editorModalTitle'),
    btnCloseEditor: document.getElementById('btnCloseEditor'),
    recipeForm: document.getElementById('recipeForm'),
    fId: document.getElementById('fId'),
    fName: document.getElementById('fName'),
    fCategory: document.getElementById('fCategory'),
    categoryOptions: document.getElementById('categoryOptions'),
    fTime: document.getElementById('fTime'),
    fDifficulty: document.getElementById('fDifficulty'),
    fServings: document.getElementById('fServings'),
    fTags: document.getElementById('fTags'),
    fDesc: document.getElementById('fDesc'),
    fImageUrl: document.getElementById('fImageUrl'),
    fImageFile: document.getElementById('fImageFile'),
    fImagePreview: document.getElementById('fImagePreview'),
    btnPickImage: document.getElementById('btnPickImage'),
    btnClearImage: document.getElementById('btnClearImage'),
    quickParseInput: document.getElementById('quickParseInput'),
    btnQuickParse: document.getElementById('btnQuickParse'),
    ingEditorList: document.getElementById('ingEditorList'),
    btnAddIngRow: document.getElementById('btnAddIngRow'),
    fSteps: document.getElementById('fSteps'),
    fTips: document.getElementById('fTips'),

    toast: document.getElementById('toast')
  };

  // =========================================================
  // 工具函数
  // =========================================================
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2300);
  }

  // 生成无图或图片加载失败时的中式暖色占位图
  function createFallbackSvg(name, category) {
    const safeName = (name || '私房菜').slice(0, 8);
    const safeCat = (category || '家常好味').slice(0, 6);
    const palettes = [
      ['#FFF2E2', '#F3D2B3', '#C8502B'],
      ['#F1F8F3', '#D2E9D8', '#2F7D4A'],
      ['#FFF8E6', '#F4DFAA', '#B97817'],
      ['#F2F6FA', '#D6E3EE', '#3B6A8C']
    ];
    let hash = 0;
    for (let i = 0; i < safeName.length; i++) {
      hash = (hash * 31 + safeName.charCodeAt(i)) % palettes.length;
    }
    const [c1, c2, accent] = palettes[Math.abs(hash) % palettes.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="560" fill="url(#g)"/>
      <circle cx="400" cy="275" r="165" fill="#FFFFFF" opacity="0.65"/>
      <circle cx="400" cy="275" r="142" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="10 8" opacity="0.35"/>
      <text x="400" y="258" text-anchor="middle" font-size="56" font-weight="700" fill="${accent}" font-family="PingFang SC, Microsoft YaHei, sans-serif">${escapeHtml(safeName)}</text>
      <rect x="330" y="294" width="140" height="36" rx="18" fill="${accent}" opacity="0.14"/>
      <text x="400" y="318" text-anchor="middle" font-size="20" font-weight="600" fill="${accent}" font-family="PingFang SC, Microsoft YaHei, sans-serif">${escapeHtml(safeCat)}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function getRecipeImage(recipe) {
    if (recipe.image && recipe.image.trim()) {
      return recipe.image.trim();
    }
    return createFallbackSvg(recipe.name, recipe.category);
  }

  // 图片失败回退绑定
  window.__handleRecipeImgErr = function (imgEl, name, cat) {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = '1';
    imgEl.src = createFallbackSvg(name, cat);
  };

  function parseCategories(rawCategory, rawCategories) {
    const list = [];
    const pushTokens = (val) => {
      String(val || '')
        .split(/[,，、/·\s]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((c) => {
          if (!list.includes(c)) list.push(c);
        });
    };

    if (Array.isArray(rawCategories)) {
      rawCategories.forEach(pushTokens);
    }
    pushTokens(rawCategory);
    return list.length ? list : ['主菜'];
  }

  function formatCategories(recipe, sep = ' · ') {
    const cats = Array.isArray(recipe.categories) && recipe.categories.length
      ? recipe.categories
      : parseCategories(recipe.category);
    return cats.join(sep);
  }

  function normalizeRecipe(raw, idx) {
    const ings = Array.isArray(raw.ingredients)
      ? raw.ingredients
          .map((item) => {
            if (typeof item === 'string') {
              return { name: item.trim(), amount: '适量', group: '主料' };
            }
            return {
              name: String(item.name || '').trim(),
              amount: String(item.amount || '适量').trim(),
              group: ['主料', '辅料', '调料'].includes(item.group) ? item.group : '主料'
            };
          })
          .filter((item) => item.name)
      : [];

    const categories = parseCategories(raw.category, raw.categories);

    return {
      id: raw.id || `recipe-${Date.now()}-${idx}`,
      name: String(raw.name || '未命名菜谱').trim(),
      category: categories.join('，'),
      categories,
      image: String(raw.image || '').trim(),
      time: String(raw.time || '20分钟').trim(),
      difficulty: String(raw.difficulty || '简单').trim(),
      servings: String(raw.servings || '2-3人份').trim(),
      tags: Array.isArray(raw.tags) ? raw.tags.map((t) => String(t).trim()).filter(Boolean) : [],
      description: String(raw.description || '').trim(),
      ingredients: ings,
      steps: Array.isArray(raw.steps) ? raw.steps.map((s) => String(s).trim()).filter(Boolean) : [],
      tips: String(raw.tips || '').trim()
    };
  }

  // =========================================================
  // 数据加载与持久化
  // =========================================================
  function hashRecipeData(data) {
    const str = JSON.stringify(data);
    let hash = 0;
    for (let i = 0; i < str.length; i += 1) {
      hash = (Math.imul(31, hash) + str.charCodeAt(i)) | 0;
    }
    return String(hash);
  }

  function loadRecipes() {
    const initial = Array.isArray(window.INITIAL_RECIPES) ? window.INITIAL_RECIPES : [];
    const currentHash = hashRecipeData(initial);
    const savedHash = localStorage.getItem(DATA_HASH_KEY);

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && savedHash === currentHash) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.recipes = parsed.map(normalizeRecipe);
          return;
        }
      } else if (saved && savedHash !== currentHash) {
        // recipes.js 外部已更新，清理旧版浏览器缓存，确保立即展示最新菜谱
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(DATA_HASH_KEY);
      }
    } catch (e) {
      console.warn('读取本地缓存失败，使用内置菜谱数据:', e);
    }

    state.recipes = initial.map(normalizeRecipe);
  }

  function saveRecipes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.recipes));
      const initial = Array.isArray(window.INITIAL_RECIPES) ? window.INITIAL_RECIPES : [];
      localStorage.setItem(DATA_HASH_KEY, hashRecipeData(initial));
    } catch (e) {
      showToast('本地存储空间不足，建议导出 JSON 备份并减少大图');
      console.error(e);
    }
  }

  // 统计全库原料（按最高优先级归组：主料 > 辅料 > 调料）
  function collectIngredientStats() {
    const rank = { 主料: 3, 辅料: 2, 调料: 1 };
    const meta = new Map(); // name -> { count, bestRank }

    state.recipes.forEach((recipe) => {
      const perRecipe = new Map();
      recipe.ingredients.forEach((ing) => {
        const name = ing.name.trim();
        if (!name) return;
        const r = rank[ing.group] || 2;
        if (!perRecipe.has(name) || r > perRecipe.get(name)) {
          perRecipe.set(name, r);
        }
      });

      perRecipe.forEach((r, name) => {
        const cur = meta.get(name) || { count: 0, bestRank: 1 };
        cur.count += 1;
        if (r > cur.bestRank) cur.bestRank = r;
        meta.set(name, cur);
      });
    });

    const main = [];
    const sub = [];
    const seasoning = [];

    meta.forEach(({ count, bestRank }, name) => {
      const entry = { name, count };
      if (bestRank === 3) main.push(entry);
      else if (bestRank === 2) sub.push(entry);
      else seasoning.push(entry);
    });

    const sorter = (a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN');
    main.sort(sorter);
    sub.sort(sorter);
    seasoning.sort(sorter);

    return { main, sub, seasoning };
  }

  // =========================================================
  // 渲染：全部菜谱视图
  // =========================================================
  function renderHeaderStats() {
    el.totalRecipeCount.textContent = `${state.recipes.length} 道`;
  }

  function renderCategories() {
    const counts = new Map();
    const comboSet = new Set();

    state.recipes.forEach((r) => {
      if (r.category) comboSet.add(r.category);
      r.categories.forEach((cat) => {
        counts.set(cat, (counts.get(cat) || 0) + 1);
      });
    });

    const sorted = Array.from(counts.keys()).sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a);
      const ib = CATEGORY_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b, 'zh-CN');
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    const categories = ['全部', ...sorted];
    if (!categories.includes(state.activeCategory)) {
      state.activeCategory = '全部';
    }

    el.categoryStrip.innerHTML = categories
      .map((cat) => {
        const count = cat === '全部' ? state.recipes.length : counts.get(cat);
        const activeCls = cat === state.activeCategory ? ' active' : '';
        return `<button type="button" class="cat-pill${activeCls}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}<span class="count">${count}</span></button>`;
      })
      .join('');

    // 同步录入表单的分类候选项
    if (el.categoryOptions) {
      const datalistValues = Array.from(new Set([...sorted, ...comboSet]));
      el.categoryOptions.innerHTML = datalistValues
        .map((val) => `<option value="${escapeHtml(val)}"></option>`)
        .join('');
    }
  }

  function renderQuickIngBar() {
    const { main, sub } = collectIngredientStats();
    const top = [...main, ...sub].slice(0, 10);
    if (!top.length) {
      el.quickIngBar.innerHTML = '';
      return;
    }
    el.quickIngBar.innerHTML =
      `<span class="quick-ing-label">按料速查：</span>` +
      top
        .map(
          (item) =>
            `<button type="button" class="quick-ing-chip" data-quick-ing="${escapeHtml(item.name)}">${escapeHtml(item.name)}</button>`
        )
        .join('');
  }

  function renderRecipeGrid() {
    const kw = state.searchQuery.trim().toLowerCase();
    const filtered = state.recipes.filter((r) => {
      if (state.activeCategory !== '全部' && !r.categories.includes(state.activeCategory)) {
        return false;
      }
      if (!kw) return true;
      const inName = r.name.toLowerCase().includes(kw);
      const inCat = r.categories.some((c) => c.toLowerCase().includes(kw)) || r.category.toLowerCase().includes(kw);
      const inDesc = r.description.toLowerCase().includes(kw);
      const inTags = r.tags.some((t) => t.toLowerCase().includes(kw));
      const inIngs = r.ingredients.some((i) => i.name.toLowerCase().includes(kw));
      return inName || inCat || inDesc || inTags || inIngs;
    });

    if (filtered.length === 0) {
      el.recipeGrid.innerHTML = '';
      el.recipeEmptyState.style.display = 'block';
      return;
    }

    el.recipeEmptyState.style.display = 'none';
    el.recipeGrid.innerHTML = filtered
      .map((recipe) => {
        const mainIngs = recipe.ingredients.filter((i) => i.group === '主料');
        const mainAndSub = recipe.ingredients.filter((i) => i.group !== '调料');
        const sourceIngs = mainIngs.length ? mainIngs : (mainAndSub.length ? mainAndSub : recipe.ingredients);
        const previewIngs = sourceIngs.slice(0, 4);
        const remainCount = Math.max(0, sourceIngs.length - previewIngs.length);
        const imgSrc = getRecipeImage(recipe);
        const catLabel = formatCategories(recipe, ' · ');

        return `
          <article class="recipe-card" data-recipe-id="${escapeHtml(recipe.id)}">
            <div class="card-cover">
              <img
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(recipe.name)}"
                loading="lazy"
                onerror="window.__handleRecipeImgErr(this, '${escapeHtml(recipe.name)}', '${escapeHtml(catLabel)}')"
              >
              <span class="card-badge-cat">${escapeHtml(catLabel)}</span>
              <span class="card-badge-time">⏱ ${escapeHtml(recipe.time)}</span>
            </div>
            <div class="card-body">
              <h3 class="card-title">${escapeHtml(recipe.name)}</h3>
              <p class="card-desc">${escapeHtml(recipe.description || '点击查看原料明细与做法步骤')}</p>
              <div class="card-ings">
                ${previewIngs
                  .map((i) => `<span class="card-ing-tag">${escapeHtml(i.name)}</span>`)
                  .join('')}
                ${remainCount > 0 ? `<span class="card-ing-tag more">+${remainCount}</span>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // =========================================================
  // 渲染：按原料找菜视图
  // =========================================================
  function renderIngredientView() {
    const { main, sub, seasoning } = collectIngredientStats();
    const filterKw = state.ingSearchQuery.trim().toLowerCase();

    const allIngNames = new Set([
      ...main.map((i) => i.name),
      ...sub.map((i) => i.name),
      ...seasoning.map((i) => i.name)
    ]);
    Array.from(state.selectedIngredients).forEach((name) => {
      if (!allIngNames.has(name)) state.selectedIngredients.delete(name);
    });

    const selCount = state.selectedIngredients.size;
    if (selCount > 0) {
      el.navIngBadge.textContent = String(selCount);
      el.navIngBadge.classList.remove('hidden');
      el.selectedIngBar.style.display = 'block';
      el.selectedIngCount.textContent = String(selCount);
      el.selectedIngChips.innerHTML = Array.from(state.selectedIngredients)
        .map(
          (name) =>
            `<button type="button" class="selected-chip" data-toggle-ing="${escapeHtml(name)}">${escapeHtml(name)} <span class="remove-x">✕</span></button>`
        )
        .join('');
    } else {
      el.navIngBadge.classList.add('hidden');
      el.selectedIngBar.style.display = 'none';
      el.selectedIngChips.innerHTML = '';
    }

    el.modeSmart.classList.toggle('active', state.matchMode === 'smart');
    el.modeAll.classList.toggle('active', state.matchMode === 'all');
    el.ignoreSeasoningToggle.checked = state.ignoreSeasonings;

    const renderChips = (list, emptyText) =>
      list.length
        ? list
            .map((item) => {
              const sel = state.selectedIngredients.has(item.name) ? ' selected' : '';
              return `<button type="button" class="ing-chip${sel}" data-toggle-ing="${escapeHtml(item.name)}">${escapeHtml(item.name)}<span class="ing-cnt">${item.count}</span></button>`;
            })
            .join('')
        : `<span class="detail-section-hint">${emptyText}</span>`;

    const filteredMain = filterKw
      ? main.filter((i) => i.name.toLowerCase().includes(filterKw))
      : main;
    el.mainIngCloud.innerHTML = renderChips(filteredMain, '没有匹配的核心主料');

    const filteredSub = filterKw ? sub.filter((i) => i.name.toLowerCase().includes(filterKw)) : sub;
    el.subCountLabel.textContent = `(${filteredSub.length})`;
    const shouldExpandSub = state.showSub || (Boolean(filterKw) && filteredSub.length > 0);
    el.subSection.classList.toggle('collapsed', !shouldExpandSub);
    el.btnToggleSub.textContent = shouldExpandSub ? '收起 ▴' : '展开 ▾';
    el.subIngCloud.innerHTML = renderChips(filteredSub, '没有匹配的配菜或辅料');

    const filteredSeasoning = filterKw
      ? seasoning.filter((i) => i.name.toLowerCase().includes(filterKw))
      : seasoning;
    el.seasoningCountLabel.textContent = `(${filteredSeasoning.length})`;
    const shouldExpandSeasoning = state.showSeasonings || (Boolean(filterKw) && filteredSeasoning.length > 0);
    el.seasoningSection.classList.toggle('collapsed', !shouldExpandSeasoning);
    el.btnToggleSeasonings.textContent = shouldExpandSeasoning ? '收起 ▴' : '展开 ▾';
    el.seasoningIngCloud.innerHTML = renderChips(filteredSeasoning, '没有匹配的调料');

    renderMatchResults();
  }

  function renderMatchResults() {
    const selectedArr = Array.from(state.selectedIngredients);

    if (selectedArr.length === 0) {
      el.matchResultsTitle.textContent = '点选上方原料，马上看能做什么菜';
      el.matchResultsSub.textContent = '';
      el.matchResultsList.innerHTML = `
        <div class="empty-state" style="padding: 26px 16px;">
          <div class="empty-icon">🥕</div>
          <p class="empty-title">试试点选「牛肉」「土豆」或「鸡蛋」</p>
          <p class="empty-desc">支持多选食材组合查询，还会贴心算出每道菜还差哪些料</p>
        </div>
      `;
      return;
    }

    const results = [];

    state.recipes.forEach((recipe) => {
      const allRecipeIngNames = recipe.ingredients.map((i) => i.name);
      const matched = selectedArr.filter((name) => allRecipeIngNames.includes(name));

      if (matched.length === 0) return;
      if (state.matchMode === 'all' && matched.length < selectedArr.length) return;

      // 计算该菜还缺少的原料（主料优先展示）
      const groupRank = { 主料: 3, 辅料: 2, 调料: 1 };
      const relevantIngs = (
        state.ignoreSeasonings
          ? recipe.ingredients.filter((i) => i.group !== '调料')
          : recipe.ingredients
      )
        .slice()
        .sort((a, b) => (groupRank[b.group] || 0) - (groupRank[a.group] || 0));

      const missing = relevantIngs
        .map((i) => i.name)
        .filter((name) => !state.selectedIngredients.has(name));

      const uniqueMissing = Array.from(new Set(missing));
      const coverage = relevantIngs.length > 0 ? matched.length / relevantIngs.length : 1;

      results.push({
        recipe,
        matched,
        missing: uniqueMissing,
        coverage
      });
    });

    // 排序：命中数量多优先 -> 缺料少优先 -> 覆盖率高优先
    results.sort((a, b) => {
      if (b.matched.length !== a.matched.length) return b.matched.length - a.matched.length;
      if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
      return b.coverage - a.coverage;
    });

    el.matchResultsTitle.textContent = `找到 ${results.length} 道可做的菜`;
    el.matchResultsSub.textContent =
      state.matchMode === 'all' ? '已筛选同时包含全部所选原料' : '按匹配度与缺料数排序';

    if (results.length === 0) {
      el.matchResultsList.innerHTML = `
        <div class="empty-state" style="padding: 28px 16px;">
          <div class="empty-icon">🤔</div>
          <p class="empty-title">暂无同时包含这些原料的菜谱</p>
          <p class="empty-desc">可以切换到「智能推荐」模式，或减少一两样已选原料试试</p>
        </div>
      `;
      return;
    }

    el.matchResultsList.innerHTML = results
      .map(({ recipe, matched, missing }) => {
        const isReady = missing.length === 0;
        const statusText = isReady
          ? '食材齐活 ✓'
          : `命中 ${matched.length} · 缺 ${missing.length} 样`;
        const statusCls = isReady ? 'ready' : 'partial';
        const imgSrc = getRecipeImage(recipe);

        return `
          <article class="match-card" data-recipe-id="${escapeHtml(recipe.id)}">
            <div class="match-thumb">
              <img
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(recipe.name)}"
                loading="lazy"
                onerror="window.__handleRecipeImgErr(this, '${escapeHtml(recipe.name)}', '${escapeHtml(recipe.category)}')"
              >
            </div>
            <div class="match-info">
              <div>
                <div class="match-top">
                  <h4 class="match-name">${escapeHtml(recipe.name)}</h4>
                  <span class="match-status ${statusCls}">${statusText}</span>
                </div>
                <div class="match-meta">${escapeHtml(formatCategories(recipe, ' / '))} · ⏱ ${escapeHtml(recipe.time)} · ${escapeHtml(recipe.difficulty)}</div>
              </div>
              <div class="match-tags-row">
                ${matched.map((m) => `<span class="tag-hit">✓ ${escapeHtml(m)}</span>`).join('')}
                ${missing
                  .slice(0, 4)
                  .map((m) => `<span class="tag-miss">缺 ${escapeHtml(m)}</span>`)
                  .join('')}
                ${missing.length > 4 ? `<span class="tag-miss">+${missing.length - 4}样</span>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // =========================================================
  // 渲染：管理视图
  // =========================================================
  function renderManageView() {
    const { main, sub, seasoning } = collectIngredientStats();
    const catSet = new Set();
    state.recipes.forEach((r) => r.categories.forEach((c) => catSet.add(c)));

    el.statRecipes.textContent = String(state.recipes.length);
    el.statIngredients.textContent = String(main.length + sub.length + seasoning.length);
    el.statCategories.textContent = String(catSet.size);

    el.topIngredientsList.innerHTML = main
      .slice(0, 12)
      .map(
        (item) =>
          `<button type="button" class="ing-chip" data-quick-ing="${escapeHtml(item.name)}">${escapeHtml(item.name)}<span class="ing-cnt">${item.count}道</span></button>`
      )
      .join('');
  }

  function renderAll() {
    renderHeaderStats();
    renderCategories();
    renderQuickIngBar();
    renderRecipeGrid();
    renderIngredientView();
    renderManageView();
  }

  // =========================================================
  // 详情弹窗
  // =========================================================
  function openDetail(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    if (!recipe) return;

    state.currentDetailId = recipeId;
    el.detailModalTitle.textContent = recipe.name;

    const checkedSet = state.checkedIngredients[recipeId] || new Set();
    const doneStepSet = state.doneSteps[recipeId] || new Set();
    const imgSrc = getRecipeImage(recipe);

    // 按分组拆分原料
    const groups = [
      { key: '主料', cls: 'main', items: [] },
      { key: '辅料', cls: 'sub', items: [] },
      { key: '调料', cls: 'seasoning', items: [] }
    ];

    recipe.ingredients.forEach((ing, idx) => {
      const target = groups.find((g) => g.key === ing.group) || groups[0];
      target.items.push({ ...ing, idx });
    });

    const ingHtml = groups
      .filter((g) => g.items.length > 0)
      .map(
        (g) => `
          <div class="ing-group-block">
            <span class="ing-group-badge ${g.cls}">${g.key}</span>
            ${g.items
              .map((item) => {
                const isChecked = checkedSet.has(item.idx);
                return `
                  <div class="ing-row${isChecked ? ' checked' : ''}" data-ing-idx="${item.idx}">
                    <div class="ing-row-left">
                      <input type="checkbox" class="ing-check" data-check-ing="${item.idx}" ${isChecked ? 'checked' : ''} aria-label="标记已准备 ${escapeHtml(item.name)}">
                      <button type="button" class="ing-name-btn" data-find-by-ing="${escapeHtml(item.name)}" title="按此原料找菜">${escapeHtml(item.name)}</button>
                    </div>
                    <div class="ing-row-right">
                      <span class="ing-amount">${escapeHtml(item.amount)}</span>
                      <button type="button" class="ing-find-pill" data-find-by-ing="${escapeHtml(item.name)}">找同料</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
      )
      .join('');

    const stepsHtml = recipe.steps.length
      ? recipe.steps
          .map((step, idx) => {
            const isDone = doneStepSet.has(idx);
            return `
              <div class="step-item${isDone ? ' done' : ''}" data-step-idx="${idx}">
                <div class="step-num">${isDone ? '✓' : idx + 1}</div>
                <p class="step-text">${escapeHtml(step)}</p>
              </div>
            `;
          })
          .join('')
      : `<p class="detail-section-hint">暂未录入具体步骤，点下方「编辑菜谱」随时补充</p>`;

    el.detailContent.innerHTML = `
      <div class="detail-hero">
        <img
          src="${escapeHtml(imgSrc)}"
          alt="${escapeHtml(recipe.name)}"
          onerror="window.__handleRecipeImgErr(this, '${escapeHtml(recipe.name)}', '${escapeHtml(recipe.category)}')"
        >
      </div>
      <div class="detail-body">
        <div class="detail-title-row">
          <h3 class="detail-title">${escapeHtml(recipe.name)}</h3>
          <div class="detail-cat-badges">
            ${recipe.categories.map((c) => `<span class="detail-cat-badge">${escapeHtml(c)}</span>`).join('')}
          </div>
        </div>

        ${recipe.description ? `<p class="detail-desc">${escapeHtml(recipe.description)}</p>` : ''}

        <div class="detail-meta-strip">
          <div class="meta-pill">
            <div class="meta-pill-label">烹饪耗时</div>
            <div class="meta-pill-val">⏱ ${escapeHtml(recipe.time)}</div>
          </div>
          <div class="meta-pill">
            <div class="meta-pill-label">难易程度</div>
            <div class="meta-pill-val">🔥 ${escapeHtml(recipe.difficulty)}</div>
          </div>
          <div class="meta-pill">
            <div class="meta-pill-label">建议份量</div>
            <div class="meta-pill-val">🍽 ${escapeHtml(recipe.servings)}</div>
          </div>
        </div>

        ${
          recipe.tags.length
            ? `<div class="detail-tags">${recipe.tags.map((t) => `<span class="detail-tag"># ${escapeHtml(t)}</span>`).join('')}</div>`
            : ''
        }

        <div class="detail-section">
          <div class="detail-section-head">
            <h4 class="detail-section-title">🧺 原料清单（共 ${recipe.ingredients.length} 样）</h4>
            <span class="detail-section-hint">可勾选备菜 / 点原料查同料菜</span>
          </div>
          ${ingHtml}
        </div>

        <div class="detail-section">
          <div class="detail-section-head">
            <h4 class="detail-section-title">🍳 做法步骤</h4>
            <span class="detail-section-hint">轻触步骤可标记已完成</span>
          </div>
          <div class="steps-list">${stepsHtml}</div>
        </div>

        ${
          recipe.tips
            ? `<div class="tips-box"><strong>💡 私房小贴士：</strong>${escapeHtml(recipe.tips)}</div>`
            : ''
        }

        <div class="detail-footer-actions">
          <button type="button" class="btn btn-secondary" id="btnDetailEdit">✏️ 编辑这道菜</button>
          <button type="button" class="btn btn-danger-soft" id="btnDetailDelete">🗑 删除菜谱</button>
        </div>
      </div>
    `;

    el.detailContent.scrollTop = 0;
    el.detailModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDetail() {
    el.detailModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // =========================================================
  // 录入 / 编辑抽屉
  // =========================================================
  function createIngRowElement(ing = { name: '', amount: '', group: '主料' }) {
    const row = document.createElement('div');
    row.className = 'ing-editor-row';
    row.innerHTML = `
      <input type="text" class="form-input ing-f-name" placeholder="原料名（如牛肉）" value="${escapeHtml(ing.name)}">
      <input type="text" class="form-input ing-f-amount" placeholder="用量（如500g）" value="${escapeHtml(ing.amount)}">
      <select class="form-select ing-f-group">
        <option value="主料"${ing.group === '主料' ? ' selected' : ''}>主料</option>
        <option value="辅料"${ing.group === '辅料' ? ' selected' : ''}>辅料</option>
        <option value="调料"${ing.group === '调料' ? ' selected' : ''}>调料</option>
      </select>
      <button type="button" class="ing-del-btn" aria-label="删除原料">✕</button>
    `;
    row.querySelector('.ing-del-btn').addEventListener('click', () => {
      if (el.ingEditorList.children.length > 1) {
        row.remove();
      } else {
        row.querySelector('.ing-f-name').value = '';
        row.querySelector('.ing-f-amount').value = '';
      }
    });
    return row;
  }

  function updateImagePreview(src) {
    if (src && src.trim()) {
      el.fImagePreview.innerHTML = `<img src="${escapeHtml(src.trim())}" alt="预览图">`;
    } else {
      el.fImagePreview.textContent = '暂无配图（保存后将自动生成专属卡片图）';
    }
  }

  function openEditor(recipe = null) {
    el.recipeForm.reset();
    el.ingEditorList.innerHTML = '';

    if (recipe) {
      el.editorModalTitle.textContent = `编辑：${recipe.name}`;
      el.fId.value = recipe.id;
      el.fName.value = recipe.name;
      el.fCategory.value = recipe.category;
      el.fTime.value = recipe.time;
      el.fDifficulty.value = recipe.difficulty;
      el.fServings.value = recipe.servings;
      el.fTags.value = recipe.tags.join(' ');
      el.fDesc.value = recipe.description;
      el.fImageUrl.value = recipe.image || '';
      el.fSteps.value = recipe.steps.join('\n');
      el.fTips.value = recipe.tips;
      updateImagePreview(recipe.image);

      const list = recipe.ingredients.length ? recipe.ingredients : [{ name: '', amount: '', group: '主料' }];
      list.forEach((ing) => el.ingEditorList.appendChild(createIngRowElement(ing)));
    } else {
      el.editorModalTitle.textContent = '记一道新菜';
      el.fId.value = '';
      el.fCategory.value = '主菜';
      el.fTime.value = '20分钟';
      el.fDifficulty.value = '简单';
      el.fServings.value = '2-3人份';
      updateImagePreview('');
      el.ingEditorList.appendChild(createIngRowElement({ name: '', amount: '', group: '主料' }));
      el.ingEditorList.appendChild(createIngRowElement({ name: '', amount: '', group: '辅料' }));
      el.ingEditorList.appendChild(createIngRowElement({ name: '', amount: '', group: '调料' }));
    }

    el.editorModal.querySelector('.modal-scroll').scrollTop = 0;
    el.editorModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeEditor() {
    el.editorModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // 图片压缩转 DataURL，适配手机相册大图
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 800;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // 快捷拆行解析，例如："牛腩 500g，西红柿 3个，土豆 2个"
  function handleQuickParse() {
    const raw = el.quickParseInput.value.trim();
    if (!raw) {
      showToast('先输入一串原料，用逗号或顿号隔开');
      return;
    }
    const tokens = raw
      .split(/[,，、;；\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (!tokens.length) return;

    // 如果当前列表只有空行，先清掉空行
    const existingRows = Array.from(el.ingEditorList.querySelectorAll('.ing-editor-row'));
    const allEmpty = existingRows.every(
      (r) => !r.querySelector('.ing-f-name').value.trim() && !r.querySelector('.ing-f-amount').value.trim()
    );
    if (allEmpty) {
      el.ingEditorList.innerHTML = '';
    }

    const commonSeasonings = ['盐', '生抽', '老抽', '蚝油', '料酒', '白糖', '冰糖', '食用油', '醋', '白醋', '陈醋', '胡椒粉', '白胡椒粉', '淀粉', '五香粉', '鸡精', '番茄酱'];

    tokens.forEach((token) => {
      const parts = token.split(/\s+/);
      const name = parts[0] || '';
      const amount = parts.slice(1).join(' ') || '适量';
      const group = commonSeasonings.includes(name) ? '调料' : '主料';
      el.ingEditorList.appendChild(createIngRowElement({ name, amount, group }));
    });

    el.quickParseInput.value = '';
    showToast(`已快捷拆分 ${tokens.length} 样原料`);
  }

  // =========================================================
  // 页面切换与导航
  // =========================================================
  function switchTab(tabName) {
    state.activeTab = tabName;
    Object.keys(el.viewSections).forEach((key) => {
      el.viewSections[key].classList.toggle('active', key === tabName);
    });
    el.navItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function jumpToIngredientSearch(ingName) {
    closeDetail();
    state.selectedIngredients.clear();
    state.selectedIngredients.add(ingName);
    state.ingSearchQuery = '';
    el.ingSearchInput.value = '';
    el.clearIngSearch.classList.add('hidden');
    renderIngredientView();
    switchTab('ingredients');
    showToast(`已为你筛出包含「${ingName}」的菜谱`);
  }

  // =========================================================
  // 导入 / 导出
  // =========================================================
  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportAsRecipesJs() {
    const jsContent =
      `// 导出时间：${new Date().toLocaleString('zh-CN')}\n` +
      `// 将本文件覆盖项目中的 recipes.js 即可永久生效\n` +
      `window.INITIAL_RECIPES = ${JSON.stringify(state.recipes, null, 2)};\n`;
    downloadTextFile('recipes.js', jsContent, 'application/javascript;charset=utf-8');
    showToast('已导出 recipes.js，覆盖原文件即可永久保存');
  }

  function exportAsJson() {
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadTextFile(
      `私房小菜单备份-${dateStr}.json`,
      JSON.stringify(state.recipes, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('JSON 备份已导出');
  }

  // =========================================================
  // 事件绑定
  // =========================================================
  function bindEvents() {
    // 底部导航切换
    el.navItems.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // 新增菜谱入口
    [el.btnOpenAdd, el.btnEmptyAdd, el.btnManageAdd].forEach((btn) => {
      btn.addEventListener('click', () => openEditor(null));
    });

    // 全部菜谱搜索
    el.recipeSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      el.clearRecipeSearch.classList.toggle('hidden', !state.searchQuery);
      renderRecipeGrid();
    });

    el.clearRecipeSearch.addEventListener('click', () => {
      state.searchQuery = '';
      el.recipeSearchInput.value = '';
      el.clearRecipeSearch.classList.add('hidden');
      renderRecipeGrid();
    });

    // 分类点击
    el.categoryStrip.addEventListener('click', (e) => {
      const pill = e.target.closest('.cat-pill');
      if (!pill) return;
      state.activeCategory = pill.dataset.cat;
      renderCategories();
      renderRecipeGrid();
    });

    // 快捷原料直达（首页 + 管理页）
    document.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('[data-quick-ing]');
      if (quickBtn) {
        jumpToIngredientSearch(quickBtn.dataset.quickIng);
        return;
      }

      // 打开菜谱详情（全部菜谱卡片 & 原料匹配结果卡片）
      const card = e.target.closest('[data-recipe-id]');
      if (card) {
        openDetail(card.dataset.recipeId);
        return;
      }
    });

    // 按原料搜索框
    el.ingSearchInput.addEventListener('input', (e) => {
      state.ingSearchQuery = e.target.value;
      el.clearIngSearch.classList.toggle('hidden', !state.ingSearchQuery);
      renderIngredientView();
    });

    el.clearIngSearch.addEventListener('click', () => {
      state.ingSearchQuery = '';
      el.ingSearchInput.value = '';
      el.clearIngSearch.classList.add('hidden');
      renderIngredientView();
    });

    // 点选/取消原料芯片
    el.viewSections.ingredients.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-toggle-ing]');
      if (!chip) return;
      const name = chip.dataset.toggleIng;
      if (state.selectedIngredients.has(name)) {
        state.selectedIngredients.delete(name);
      } else {
        state.selectedIngredients.add(name);
      }
      renderIngredientView();
    });

    el.btnClearSelectedIng.addEventListener('click', () => {
      state.selectedIngredients.clear();
      renderIngredientView();
    });

    el.modeSmart.addEventListener('click', () => {
      state.matchMode = 'smart';
      renderIngredientView();
    });

    el.modeAll.addEventListener('click', () => {
      state.matchMode = 'all';
      renderIngredientView();
    });

    el.ignoreSeasoningToggle.addEventListener('change', (e) => {
      state.ignoreSeasonings = e.target.checked;
      renderMatchResults();
    });

    el.btnToggleSub.addEventListener('click', () => {
      state.showSub = !state.showSub;
      renderIngredientView();
    });

    el.btnToggleSeasonings.addEventListener('click', () => {
      state.showSeasonings = !state.showSeasonings;
      renderIngredientView();
    });

    // 详情弹窗内交互
    el.btnCloseDetail.addEventListener('click', closeDetail);
    el.detailModal.addEventListener('click', (e) => {
      if (e.target === el.detailModal) closeDetail();
    });

    el.detailContent.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-check-ing]');
      if (!cb || !state.currentDetailId) return;
      const idx = Number(cb.dataset.checkIng);
      if (!state.checkedIngredients[state.currentDetailId]) {
        state.checkedIngredients[state.currentDetailId] = new Set();
      }
      const set = state.checkedIngredients[state.currentDetailId];
      if (cb.checked) set.add(idx);
      else set.delete(idx);
      const row = cb.closest('.ing-row');
      if (row) row.classList.toggle('checked', cb.checked);
    });

    el.detailContent.addEventListener('click', (e) => {
      const findBtn = e.target.closest('[data-find-by-ing]');
      if (findBtn) {
        jumpToIngredientSearch(findBtn.dataset.findByIng);
        return;
      }

      const stepItem = e.target.closest('.step-item');
      if (stepItem && state.currentDetailId) {
        const idx = Number(stepItem.dataset.stepIdx);
        if (!state.doneSteps[state.currentDetailId]) {
          state.doneSteps[state.currentDetailId] = new Set();
        }
        const set = state.doneSteps[state.currentDetailId];
        if (set.has(idx)) {
          set.delete(idx);
          stepItem.classList.remove('done');
          stepItem.querySelector('.step-num').textContent = String(idx + 1);
        } else {
          set.add(idx);
          stepItem.classList.add('done');
          stepItem.querySelector('.step-num').textContent = '✓';
        }
        return;
      }

      if (e.target.closest('#btnDetailEdit')) {
        const recipe = state.recipes.find((r) => r.id === state.currentDetailId);
        if (recipe) {
          closeDetail();
          openEditor(recipe);
        }
        return;
      }

      if (e.target.closest('#btnDetailDelete')) {
        const recipe = state.recipes.find((r) => r.id === state.currentDetailId);
        if (!recipe) return;
        if (confirm(`确定要删除「${recipe.name}」吗？`)) {
          state.recipes = state.recipes.filter((r) => r.id !== recipe.id);
          saveRecipes();
          closeDetail();
          renderAll();
          showToast(`已删除「${recipe.name}」`);
        }
      }
    });

    // 录入/编辑弹窗交互
    el.btnCloseEditor.addEventListener('click', closeEditor);
    el.editorModal.addEventListener('click', (e) => {
      if (e.target === el.editorModal) closeEditor();
    });

    el.btnAddIngRow.addEventListener('click', () => {
      el.ingEditorList.appendChild(createIngRowElement({ name: '', amount: '', group: '主料' }));
    });

    el.btnQuickParse.addEventListener('click', handleQuickParse);

    el.fImageUrl.addEventListener('input', (e) => {
      updateImagePreview(e.target.value);
    });

    el.btnPickImage.addEventListener('click', () => {
      el.fImageFile.click();
    });

    el.btnClearImage.addEventListener('click', () => {
      el.fImageUrl.value = '';
      el.fImageFile.value = '';
      updateImagePreview('');
    });

    el.fImageFile.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file);
        el.fImageUrl.value = dataUrl;
        updateImagePreview(dataUrl);
        showToast('图片已压缩并加载');
      } catch (err) {
        showToast('图片读取失败，请换一张试试');
        console.error(err);
      }
    });

    el.recipeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.fName.value.trim();
      if (!name) {
        showToast('请填写菜名');
        return;
      }

      const ingredients = Array.from(el.ingEditorList.querySelectorAll('.ing-editor-row'))
        .map((row) => ({
          name: row.querySelector('.ing-f-name').value.trim(),
          amount: row.querySelector('.ing-f-amount').value.trim() || '适量',
          group: row.querySelector('.ing-f-group').value
        }))
        .filter((i) => i.name);

      if (ingredients.length === 0) {
        showToast('请至少填写一种原料');
        return;
      }

      const tags = el.fTags.value
        .split(/[,，、\s]+/)
        .map((t) => t.trim())
        .filter(Boolean);

      const steps = el.fSteps.value
        .split(/\n+/)
        .map((s) => s.replace(/^\d+[\.、\s]+/, '').trim())
        .filter(Boolean);

      const existingId = el.fId.value.trim();
      const recipeObj = normalizeRecipe(
        {
          id: existingId || `recipe-${Date.now()}`,
          name,
          category: el.fCategory.value.trim() || '主菜',
          time: el.fTime.value.trim() || '20分钟',
          difficulty: el.fDifficulty.value,
          servings: el.fServings.value.trim() || '2-3人份',
          tags,
          description: el.fDesc.value.trim(),
          image: el.fImageUrl.value.trim(),
          ingredients,
          steps,
          tips: el.fTips.value.trim()
        },
        0
      );

      if (existingId) {
        const idx = state.recipes.findIndex((r) => r.id === existingId);
        if (idx >= 0) state.recipes[idx] = recipeObj;
        else state.recipes.unshift(recipeObj);
        showToast(`已更新「${recipeObj.name}」`);
      } else {
        state.recipes.unshift(recipeObj);
        showToast(`已录入「${recipeObj.name}」`);
      }

      saveRecipes();
      closeEditor();
      renderAll();
    });

    // 管理页导出/导入/重置
    el.btnExportJs.addEventListener('click', exportAsRecipesJs);
    el.btnExportJson.addEventListener('click', exportAsJson);
    el.btnImportJson.addEventListener('click', () => el.importFileInput.click());

    el.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed) || parsed.length === 0) {
            throw new Error('格式无效');
          }
          state.recipes = parsed.map(normalizeRecipe);
          saveRecipes();
          renderAll();
          showToast(`成功导入 ${state.recipes.length} 道菜谱`);
        } catch (err) {
          showToast('导入失败：请选择有效的菜谱 JSON 文件');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    el.btnResetDefault.addEventListener('click', () => {
      if (confirm('确定要恢复为内置的初始菜单吗？你在浏览器中手动新增或修改的菜谱将被覆盖（建议先导出备份）。')) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(DATA_HASH_KEY);
        loadRecipes();
        state.selectedIngredients.clear();
        state.activeCategory = '全部';
        renderAll();
        showToast('已恢复内置初始菜单');
      }
    });

    // ESC 键关闭弹窗（桌面预览友好）
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (el.editorModal.classList.contains('open')) closeEditor();
        else if (el.detailModal.classList.contains('open')) closeDetail();
      }
    });
  }

  // 初始化
  loadRecipes();
  bindEvents();
  renderAll();
})();

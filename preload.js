/**
 * uTools 预加载脚本 - 字符串处理工具
 * 注册各子功能入口，处理划词文本自动填充
 */

// 功能码 → Tab 索引映射
var featureTabMap = {
  'string-processor': 0,
  'remove-empty': 0,
  'text-add-quotes': 1,
  'text-diff': 5,
  'text-intersect': 6,
  'line-to-space': 7,
  'deduplicate': 4
};

// 功能码 → 输入框 ID 映射（用于划词填充）
var featureInputMap = {
  'remove-empty': 'input-empty',
  'text-add-quotes': 'input-quotes',
  'text-diff': 'input-diff-1',
  'text-intersect': 'input-intersect-1',
  'line-to-space': 'input-line-space',
  'deduplicate': 'input-dedup'
};

/**
 * 统一处理功能入口
 * @param {string} featureCode - 功能码
 * @param {object} action - uTools 传入的 action 对象（含 payload 等）
 */
function handleFeatureEnter(featureCode, action) {
  // 切换到对应 Tab
  var tabIndex = featureTabMap[featureCode];
  if (tabIndex !== undefined && typeof window.switchTab === 'function') {
    window.switchTab(tabIndex);
  }
  // 如果有划词文本，自动填充到对应输入框
  if (action && action.payload && featureInputMap[featureCode]) {
    var inputId = featureInputMap[featureCode];
    var el = document.getElementById(inputId);
    if (el) {
      el.value = action.payload;
    }
  }
}

// 注册所有功能码
window.exports = {
  'string-processor': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('string-processor', action);
      }
    }
  },
  'remove-empty': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('remove-empty', action);
      }
    }
  },
  'text-add-quotes': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('text-add-quotes', action);
      }
    }
  },
  'text-diff': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('text-diff', action);
      }
    }
  },
  'text-intersect': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('text-intersect', action);
      }
    }
  },
  'line-to-space': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('line-to-space', action);
      }
    }
  },
  'deduplicate': {
    mode: 'none',
    args: {
      enter: function (action) {
        handleFeatureEnter('deduplicate', action);
      }
    }
  }
};

// ============ 主题配置：薄荷紫罗兰 ============
// 整套配色 + 圆角集中定义在这一处。
//  App.vue 里把 themeConfig 喂给 <a-config-provider :theme>，作用到所有页面组件
//  main.ts 里 ConfigProvider.config 用同一份，作用到静态方法（message / Modal.confirm）
// 想换颜色只需要改这里，全站跟着变。

import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context'

export const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#722ED1', // 主色：活力紫罗兰（按钮、选中、链接）
    colorInfo: '#722ED1',
    colorSuccess: '#13C2C2', // 成功：薄荷青
    colorWarning: '#FF7A45', // 警告：暖橙
    colorError: '#FF4D4F', // 错误：珊瑚红
    colorLink: '#722ED1', // 链接颜色跟着主色走
    colorBgLayout: '#F6F2FF', // 页面布局底色：浅紫
    colorTextBase: '#2B2350', // 正文文字：深紫黑
    colorTextSecondary: '#8A84B2', // 次要文字：灰紫
    borderRadius: 8, // 全局圆角，默认只有 4，调大到 8 更现代
    fontSize: 14,
  },
  components: {
    Button: {
      controlHeight: 36, // 按钮更高一点，更大气
      borderRadius: 8,
    },
    Card: {
      borderRadiusLG: 14, // 卡片大圆角
    },
    // 下面几个 token antdv 的类型定义里没有，运行时有效，加 as any 放宽类型
    Table: {
      rowHoverBg: '#FBF9FF', // 悬停行浅紫
      borderRadiusLG: 12,
    } as any,
    Layout: {
      headerBg: '#FFFFFF', // 顶栏白色
      bodyBg: 'transparent',
    } as any,
    Menu: {
      darkItemColor: 'rgba(255, 255, 255, 0.72)',
      darkItemSelectedBg: '#722ED1', // 选中项：紫罗兰高亮
      darkItemSelectedColor: '#FFFFFF',
      darkItemHoverBg: 'rgba(255, 255, 255, 0.12)',
      itemBorderRadius: 8,
    } as any,
    Tag: { borderRadiusSM: 6 },
    Modal: { borderRadiusLG: 14 },
  },
}

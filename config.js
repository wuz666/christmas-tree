/**
 * 圣诞树云端配置
 * 部署后只需要修改这里的一个地址：把 API_BASE 改成你的 SCF 云函数 HTTP 访问路径。
 *
 * 当前使用腾讯云 SCF「函数 URL」（API 网关已停止新建）。
 * 地址必须是 HTTPS（浏览器摄像头要求安全上下文）。
 */
window.TREE_CONFIG = {
  // ===== 云函数地址（已配置） =====
  API_BASE: 'https://1428092590-fmsutifbuj.ap-guangzhou.tencentscf.com',

  // ===== 手势模型地址（放在国内 COS 桶，加载比 GitHub 快很多） =====
  // 若更换桶或目录，同步改这里即可；wasm 与模型文件都在该目录下
  MEDIAPIPE_BASE: 'https://tree-photo-1428092590.cos.ap-guangzhou.myqcloud.com/mediapipe',

  // ===== 可选配置 =====
  // 访问口令：不需要在这里填写！口令保存在云函数的环境变量 SITE_PASSCODE 里。
  // 页面打开会自动询问云函数"是否需要口令"，需要时弹出输入框，校验通过后放行。
  // 是否每次打开页面自动从云端拉取照片（默认 true，实现跨设备共享的核心）
  AUTO_LOAD_CLOUD_PHOTOS: true,
  // 上传前是否压缩图片（默认 true，手机相册原图可能很大，压缩后上传更快）
  COMPRESS_BEFORE_UPLOAD: true,
  // 压缩后的最大边长（像素），越大越清晰但上传越慢
  MAX_IMAGE_SIDE: 1600,
  // JPEG 压缩质量 0~1
  JPEG_QUALITY: 0.82,
  // 云端最多加载多少张照片（防止照片过多拖慢手机）
  MAX_PHOTOS: 60,
};

// function MP() {
//   return new Promise((resolve, reject) => {
//     window.init = function() {
//       // eslint-disable-next-line no-undef
//       resolve()
//     }
//     var script = document.createElement('script')
//     script.type = 'text/javascript'
//     script.src = 'http://api.map.baidu.com/api?v=2.0&ak=emXOTyhzfDbvC2tMX9QbQ7mZlZLtGI7x&callback=init'
//     script.onerror = reject
//     document.head.appendChild(script)
//   })
// }
// export { MP }
export default {
  init: function() {
    // console.log("初始化百度地图脚本...");
    const BMap_URL = 'https://api.map.baidu.com/api?v=2.0&ak=emXOTyhzfDbvC2tMX9QbQ7mZlZLtGI7x' + '&callback=onBMapCallback'
    return new Promise((resolve, reject) => {
      // 如果已加载直接返回
      if (typeof BMap !== 'undefined') {
        // eslint-disable-next-line no-undef
        resolve(BMap)
        return true
      }
      // 百度地图异步加载回调处理
      window.onBMapCallback = function() {
        console.log('百度地图脚本初始化成功...')
        // eslint-disable-next-line no-undef
        resolve(BMap)
      }

      // 插入script脚本
      const scriptNode = document.createElement('script')
      scriptNode.setAttribute('type', 'text/javascript')
      scriptNode.setAttribute('src', BMap_URL)
      scriptNode.async = true
      document.body.appendChild(scriptNode)
    })
  }
}

const files = {
  name: '',
  type: ''
}
export function dataURLtoFile(dataurl) {
  var arr = dataurl.split(',')
  var bstr = atob(arr[1])
  var n = bstr.length
  var u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new File([u8arr], files.name, {
    type: files.type
  })
}

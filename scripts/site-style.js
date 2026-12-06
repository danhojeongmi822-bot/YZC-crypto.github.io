hexo.extend.injector.register('head_end', () => {
  const urlFor = hexo.extend.helper.get('url_for');
  const styleUrl = urlFor.call(hexo, '/css/custom.css');
  return `<link rel="stylesheet" href="${styleUrl}">`;
});

(async () => {
  const token = decodeURIComponent(document.cookie.match(/(?:^|;\s*)token=([^;]+)/)[1]);
  const url = '/jpal/api/proxyStorage/digitalbrain/figures-embedding-891cd8b9d6d44176a85d11b1add2061c.png?t=';
  const test = async (name, headers) => {
    const r = await fetch(url + name + Date.now(), { credentials: 'omit', headers });
    console.log(name, r.status, r.headers.get('content-type'));
  };
  await test('no-cookie', {});
  await test('header-token', { Token: token });
})();

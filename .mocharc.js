module.exports = {
  spec: 'test/**/*.test.js',
  timeout: 10000,
  reporter: 'mochawesome',
  'reporter-option': ['reportDir=mochawesome-report', 'reportFilename=report', 'reportTitle=Compras API - Testes automatizados', 'html=true', 'json=true'],
};

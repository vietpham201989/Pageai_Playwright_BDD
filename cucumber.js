module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['step_definitions/*.ts', 'support/*.ts'],
    format: ['progress', 'html:reports/cucumber-report.html'],
    paths: ['features/**/*.feature']
  },
};

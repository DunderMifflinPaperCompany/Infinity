// Intentionally unsafe static-analysis fixture. Do not import or run.
const fs = require('fs')
const yaml = require('js-yaml')

function readCodingChallengeInfo(key) {
  const codingChallengeInfos = yaml.load(fs.readFileSync('./data/static/codefixes/' + key + '.info.yml', 'utf8'))
  return codingChallengeInfos
}

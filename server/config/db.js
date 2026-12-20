const mongoose = require('mongoose')

function logDatabase(status, log = console.log, hint = '') {
  const { MONGODB_DB, MONGODB_DB_USERNAME } = process.env
  log([
    '────────── MongoDB Atlas ──────────',
    `🗄️  DB名       : ${MONGODB_DB || '未設定'}`,
    `👤 ユーザー名 : ${MONGODB_DB_USERNAME || '未設定'}`,
    `📡 接続状況   : ${status}`,
    ...(hint ? [`💡 ${hint}`] : []),
    '───────────────────────────────────',
  ].join('\n'))
}

let hasConnected = false
mongoose.connection.on('connected', () => {
  logDatabase(hasConnected ? '🔄 再接続成功' : '✅ 接続成功')
  hasConnected = true
})
mongoose.connection.on('disconnected', () => {
  if (hasConnected) logDatabase('🔴 切断', console.warn)
})
mongoose.connection.on('error', error => {
  if (hasConnected) logDatabase(`⚠️ 通信エラー (${error.name})`, console.error)
})

async function connectDatabase() {
  const { MONGODB_URI, MONGODB_DB, MONGODB_DB_USERNAME, MONGODB_DB_USER_PASSWORD } = process.env
  if (!MONGODB_URI || !MONGODB_DB || !MONGODB_DB_USERNAME || !MONGODB_DB_USER_PASSWORD) {
    logDatabase('⚠️ 設定不足のため接続をスキップ', console.warn, 'server/.env の MongoDB 設定を確認してください。')
    return false
  }

  try {
    console.log('⏳ [MongoDB] 接続中…')
    await mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB,
      user: MONGODB_DB_USERNAME,
      pass: MONGODB_DB_USER_PASSWORD,
      authSource: 'admin',
      serverSelectionTimeoutMS: 10000,
    })
    return true
  } catch (error) {
    // Driver messages can contain connection details.
    logDatabase(`❌ 接続失敗 (${error.name})`, console.error, '認証情報、DNS、Atlas の IP 許可設定を確認してください。')
    return false
  }
}

module.exports = connectDatabase

if (require.main === module) {
  require('dotenv').config({ path: require('node:path').join(__dirname, '../.env'), quiet: true })
  async function checkDatabase() {
    if (!await connectDatabase()) {
      process.exitCode = 1
      return
    }
    await mongoose.connection.db.command({ ping: 1 })
    console.log('✅ [MongoDB] ping 成功')
  }
  checkDatabase()
    .catch(() => {
      console.error('❌ [MongoDB] ping 失敗')
      process.exitCode = 1
    })
    .finally(async () => {
      hasConnected = false
      await mongoose.disconnect()
    })
}

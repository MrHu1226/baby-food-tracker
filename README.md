<div align="center">
  <img src="./assets/icon.svg" width="88" height="88" alt="深墨营养三环图标" />
  <h1>宝宝辅食月历 · Baby Food Tracker</h1>
  <p>从 6 月龄开始的零后端家庭辅食月历，记录每日三餐，分析食材构成，分享成长点滴。</p>
  <p><a href="https://mrhu1226.github.io/baby-food-tracker/">在线体验</a></p>
</div>

## 当前功能

- 录入宝宝出生日期，按实际月龄显示建议
- 按月切换，点击每天后记录上午、下午、晚间三个时段
- 月初显示该月龄阶段建议
- 月末或当月中途显示构成分析和下月衔接建议
- 一键生成整月分享图片，支持下载 PNG
- 导出全部记录为 JSON，后续 App 版可继续导入
- 从备份 JSON 恢复已有记录

## 使用方式

直接用浏览器打开 [index.html](./index.html) 即可。

如果你更想通过本地服务打开，也可以在当前目录执行：

```bash
python3 -m http.server 4173
```

然后访问 `http://localhost:4173/baby-food-tracker/`

## 数据说明

- 当前版本数据保存在浏览器本地 `localStorage`
- 更换浏览器或清空缓存后，数据不会自动同步
- 已支持手动导出 `JSON` 备份，建议定期保存
- 建议先作为原型验证需求，后续再接数据库和账号体系

## 测试版发布建议

- 给家人长期测试时，建议固定使用同一个线上链接
- 生产测试链接只给家人使用，预览链接只给你自己验收
- 每次大改前先提醒家人导出一次 JSON 备份
- 适合中国大陆长期测试的主方案：腾讯云 EdgeOne Pages
- 详细发布和更新流程见 [EDGEONE_DEPLOY.md](./EDGEONE_DEPLOY.md)

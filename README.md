# IgxSnackbarの表示テキストの設定方法について

IgxSnackbar に表示するテキストを、コンテンツとして配置する方法と、`open` メソッドの引数で渡す方法を示すサンプルです。
バージョン 10.1.0 で `message` プロパティが廃止されたため、表示するテキストは `<igx-snackbar>` の中身に書くか、メソッドの引数で指定します。
このサンプルでは、2 つの方法をそれぞれボタンで試せます。なお、最新版では、スナックバーを表示するメソッドの名前が `show` から `open` に変わっています。

詳しい解説は、KB 記事「[IgxSnackbarの表示テキストの設定方法について](https://kb.jp.infragistics.com/?p=4129)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `<igx-snackbar>` の中にテキストを書く例と、`open('...')` の引数でテキストを渡す例を配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): `IgxSnackbarComponent` と `IgxButtonDirective` を import しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。

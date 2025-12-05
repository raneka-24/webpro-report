const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/kondate", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('kondate', {data: kondatemenu} );
});

let pokemon_g = [
  { id:1,  hatubai:"1996年2月27日", name:"ポケットモンスター 赤・緑",                               sedai:"第1世代",tihou:"カントー地方", gosanke:"フシギダネ,ヒトカゲ,ゼニガメ", },
  { id:2,  hatubai:"1996年10月15日",name:"ポケットモンスター 青",                                  sedai:"第1世代",tihou:"カントー地方",gosanke:"フシギダネ,ヒトカゲ,ゼニガメ"},
  { id:3,  hatubai:"1998年9月12日", name:"ポケットモンスター ピカチュウ",                            sedai:"第1世代",tihou:"カントー地方",gosanke:"フシギダネ,ヒトカゲ,ゼニガメ"},
  { id:4,  hatubai:"1999年11月21日",name:"ポケットモンスター 金・銀",                               sedai:"第2世代",tihou:"ジョウト地方",gosanke:"チコリータ,ヒノアラシ,ワニノコ"},
  { id:5,  hatubai:"2000年12月14日",name:"ポケットモンスター クリスタルバージョン",                    sedai:"第2世代",tihou:"ジョウト地方",gosanke:"チコリータ,ヒノアラシ,ワニノコ"},
  { id:6,  hatubai:"2002年11月21日",name:"ポケットモンスター ルビー・サファイア",                      sedai:"第3世代",tihou:"ホウエン地方",gosanke:"キモリ,アチャモ,ミズゴロウ"},
  { id:7,  hatubai:"2004年1月29日", name:"ポケットモンスター ファイアレッド・リーフグリーン",            sedai:"第3世代",tihou:"カントー地方",gosanke:"フシギダネ,ヒトカゲ,ゼニガメ"},
  { id:8,  hatubai:"2004年9月16日", name:"ポケットモンスター エメラルド",                             sedai:"第3世代",tihou:"ホウエン地方",gosanke:"キモリ,アチャモ,ミズゴロウ"},
  { id:9,  hatubai:"2006年9月28日", name:"ポケットモンスター ダイヤモンド・パール",                    sedai:"第4世代",tihou:"シンオウ地方",gosanke:"ナエトル,ヒコザル,ポッチャマ"},
  { id:10, hatubai:"2008年9月13日", name:"ポケットモンスター プラチナ",                              sedai:"第4世代",tihou:"シンオウ地方",gosanke:"ナエトル,ヒコザル,ポッチャマ"},
  { id:11, hatubai:"2009年9月12日", name:"ポケットモンスター ハートゴールド・ソウルシルバー",            sedai:"第4世代",tihou:"ジョウト地方",gosanke:"チコリータ,ヒノアラシ,ワニノコ"},
  { id:12, hatubai:"2010年9月18日", name:"ポケットモンスター ブラック・ホワイト",                      sedai:"第5世代",tihou:"イッシュ地方",gosanke:"ツタージャ,ポカブ,ミジュマル"},
  { id:13, hatubai:"2012年6月23日", name:"ポケットモンスター ブラック2・ホワイト2",                    sedai:"第5世代",tihou:"イッシュ地方",gosanke:"ツタージャ,ポカブ,ミジュマル"},
  { id:14, hatubai:"2013年10月12日",name:"ポケットモンスター X・Y",                                 sedai:"第6世代",tihou:"カロス地方",gosanke:"ハリマロン,フォッコ,ケロマツ"},
  { id:15, hatubai:"2014年11月21日",name:"ポケットモンスター オメガルビー・アルファサファイア",          sedai:"第6世代",tihou:"ホウエン地方",gosanke:"キモリ,アチャモ,ミズゴロウ"},
  { id:16, hatubai:"2016年11月18日",name:"ポケットモンスター サン・ムーン",                           sedai:"第7世代",tihou:"アローラ地方",gosanke:"モクロー,ニャビー,アシマリ"},
  { id:17, hatubai:"2017年11月17日",name:"ポケットモンスター ウルトラサン・ウルトラムーン",              sedai:"第7世代",tihou:"アローラ地方",gosanke:"モクロー,ニャビー,アシマリ"},
  { id:18, hatubai:"2018年11月16日",name:"ポケットモンスター Let’s Go! ピカチュウ・Let’s Go! イーブイ", sedai:"第7世代",tihou:"カントー地方",gosanke:"ピカチュウ,イーブイ"},
  { id:19, hatubai:"2019年11月15日",name:"ポケットモンスター ソード・シールド",                        sedai:"第8世代",tihou:"ガラル地方",gosanke:"サルノリ,ヒバニー,メッソン"},
  { id:20, hatubai:"2021年11月19日",name:"ポケットモンスター ブリリアントダイヤモンド・シャイニングパール", sedai:"第8世代",tihou:"シンオウ地方",gosanke:"ナエトル,ヒコザル,ポッチャマ"},
  { id:21, hatubai:"2022年1月28日", name:"Pokémon LEGENDS アルセウス",                             sedai:"第8世代",tihou:"シンオウ地方",gosanke:"モクロー,ヒノアラシ,ミジュマル"},
  { id:22, hatubai:"2022年11月18日",name:"ポケットモンスター スカーレット・ヴァイオレット",              sedai:"第9世代",tihou:"パルデア地方",gosanke:"ニャオハ,ホゲータ,クワッス"},
  { id:23, hatubai:"2025年10月16日",name:"Pokémon LEGENDS Z-A",                                   sedai:"第9世代",tihou:"カロス地方",gosanke:"チコリータ,ポカブ,ワニノコ"},
];

app.get("/pokemon", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('pkdb', {data: pokemon_g} );
});

app.get("/pacas", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('pacas', {data: dougu} );
});






app.listen(8080, () => console.log("Example app listening on port 8080!"));
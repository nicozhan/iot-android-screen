/* Fuji vertical prototype - shared five-language engine */
(function(){
'use strict';
var KEY='fuji.lang.v1';
var LANGS=['zh','en','ja','fr','vi'];
var LEGACY={jp:'ja','vn':'vi'};
var NAMES={
  zh:{zh:'简体中文',en:'英语',ja:'日语',fr:'法语',vi:'越南语'},
  en:{zh:'Chinese',en:'English',ja:'Japanese',fr:'French',vi:'Vietnamese'},
  ja:{zh:'中国語',en:'英語',ja:'日本語',fr:'フランス語',vi:'ベトナム語'},
  fr:{zh:'Chinois',en:'Anglais',ja:'Japonais',fr:'Français',vi:'Vietnamien'},
  vi:{zh:'Tiếng Trung',en:'Tiếng Anh',ja:'Tiếng Nhật',fr:'Tiếng Pháp',vi:'Tiếng Việt'}
};
var P=[
["秒","秒","s","秒","s","giây"],
["中文","中文","Chinese","中国語","Chinois","Tiếng Trung"],
["简体中文","简体中文","Simplified Chinese","簡体字中国語","Chinois simplifié","Tiếng Trung giản thể"],
["日本語","日语","Japanese","日本語","Japonais","Tiếng Nhật"],
["English","英语","English","英語","Anglais","Tiếng Anh"],
["Français","法语","French","フランス語","Français","Tiếng Pháp"],
["Tiếng Việt","越南语","Vietnamese","ベトナム語","Vietnamien","Tiếng Việt"],
["中杯","中杯","Medium","ミディアム","Moyen","Ly vừa"],
["大杯","大杯","Large","ラージ","Grand","Ly lớn"],
["小杯","小杯","Small","スモール","Petit","Ly nhỏ"],
["冷饮","冷饮","Iced","アイス","Froid","Đá"],
["热饮","热饮","Hot","ホット","Chaud","Nóng"],
["冰饮","冰饮","Iced","アイス","Froid","Đá"],
["余额","余额","Balance","残高","Solde","Số dư"],
["现金余额","现金余额","Cash balance","現金残高","Solde espèces","Số dư tiền mặt"],
["余额清零","余额清零","Clear balance","残高クリア","Effacer le solde","Xóa số dư"],
["余额有效期","余额有效期","Balance validity","残高有効期限","Validité du solde","Hạn số dư"],
["剩余金额","剩余金额","Remaining amount","残額","Montant restant","Số tiền còn lại"],
["已识别金额","已识别金额","Recognized amount","認識金額","Montant reconnu","Số tiền đã nhận"],
["保留","保留","Kept","保持","Conservé","Giữ lại"],
["已移除","已移除","Removed","削除済み","Supprimé","Đã xóa"],
["状态","状态","Status","ステータス","Statut","Trạng thái"],
["编号","编号","No.","番号","N°","Số"],
["说明","说明","Description","説明","Description","Mô tả"],
["时间","时间","Time","時間","Heure","Thời gian"],
["数量","数量","Qty","数量","Quantité","SL"],
["杯型","杯型","Cup size","カップサイズ","Taille","Cỡ ly"],
["温度","温度","Temperature","温度","Température","Nhiệt độ"],
["刷卡","刷卡","Card","カード","Carte","Thẻ"],
["刷卡中","刷卡中","Processing card","カード処理中","Traitement carte","Đang xử lý thẻ"],
["取消","取消","Cancel","キャンセル","Annuler","Hủy"],
["关闭","关闭","Close","閉じる","Fermer","Đóng"],
["合计","合计","Total","合計","Total","Tổng"],
["帮助","帮助","Help","ヘルプ","Aide","Trợ giúp"],
["开始","开始","Start","開始","Démarrer","Bắt đầu"],
["忙碌","忙碌","Busy","準備中","Occupé","Bận"],
["现金","现金","Cash","現金","Espèces","Tiền mặt"],
["返回","返回","Back","戻る","Retour","Quay lại"],
["返回首页","返回首页","Back home","ホームへ戻る","Retour accueil","Về trang chủ"],
["返回商品","返回商品","Back to products","商品に戻る","Retour aux produits","Về sản phẩm"],
["返回商品 ›","返回商品 ›","Back to products ›","商品に戻る ›","Retour aux produits ›","Quay lại sản phẩm ›"],
["返回售卖界面（演示）","返回售卖界面（演示）","Back to vending (demo)","販売画面に戻る（デモ）","Retour à la vente (démo)","Về bán hàng (demo)"],
["邮箱","邮箱","Email","メール","E-mail","Email"],
["重试","重试","Retry","再試行","Réessayer","Thử lại"],
["仅扫码","仅扫码","QR only","QRのみ","QR uniquement","Chỉ QR"],
["扫码支付","扫码支付","QR payment","QR決済","Paiement QR","Thanh toán QR"],
["扫码弹窗","扫码弹窗","QR modal","QRモーダル","Modale QR","Hộp QR"],
["手机扫码","手机扫码","Scan with phone","スマホでスキャン","Scanner avec le téléphone","Quét bằng điện thoại"],
["扫码+现金","扫码+现金","QR + cash","QR+現金","QR + espèces","QR + tiền mặt"],
["扫码+现金+刷卡","扫码+现金+刷卡","QR + cash + card","QR+現金+カード","QR + espèces + carte","QR + tiền mặt + thẻ"],
["冰拿铁","冰拿铁","Iced Latte","アイスラテ","Café au lait glacé","Latte đá"],
["冰美式","冰美式","Iced Americano","アイスアメリカーノ","Americano glacé","Americano đá"],
["焦糖玛奇朵","焦糖玛奇朵","Caramel Macchiato","キャラメルマキアート","Macchiato au caramel","Macchiato caramel"],
["出货页","出货页","Dispensing","出荷ページ","Distribution","Trang xuất hàng"],
["出货中页","出货中页","Dispensing page","出荷中ページ","Page de distribution","Trang đang xuất hàng"],
["初始化","初始化","Initializing","初期化中","Initialisation","Đang khởi tạo"],
["制作中","制作中","Preparing","作成中","En préparation","Đang pha chế"],
["商品页","商品页","Products","商品ページ","Produits","Trang sản phẩm"],
["商品选择","商品选择","Select products","商品選択","Choisir un produit","Chọn sản phẩm"],
["商品清单","商品清单","Item list","商品一覧","Liste d'articles","Danh sách món"],
["广告页","广告页","Ad page","広告ページ","Page publicité","Trang quảng cáo"],
["支付页","支付页","Payment","決済ページ","Paiement","Trang thanh toán"],
["已投入","已投入","Inserted","投入済み","Inséré","Đã nạp"],
["取杯提示","取杯提示","Cup pickup notice","カップ受け取り案内","Retrait du gobelet","Nhắc lấy ly"],
["取走饮品","取走饮品","Take drink","ドリンクを受け取る","Prendre la boisson","Lấy đồ uống"],
["客服电话","客服电话","Support phone","サポート電話","Téléphone support","Điện thoại hỗ trợ"],
["应付金额","应付金额","Amount due","支払金額","Montant dû","Số tiền cần trả"],
["开始制作","开始制作","Start making","作成開始","Démarrer","Bắt đầu pha chế"],
["我知道了","我知道了","Got it","了解しました","Compris","Đã hiểu"],
["支付失败","支付失败","Payment failed","決済失敗","Échec du paiement","Thanh toán thất bại"],
["支付异常","支付异常","Payment error","決済エラー","Erreur de paiement","Lỗi thanh toán"],
["支付成功","支付成功","Payment successful","決済成功","Paiement réussi","Thanh toán thành công"],
["支付方式","支付方式","Payment method","決済方法","Moyen de paiement","Phương thức thanh toán"],
["支付状态","支付状态","Payment status","決済ステータス","Statut du paiement","Trạng thái thanh toán"],
["无购物车","无购物车","No cart","カートなし","Pas de panier","Không có giỏ"],
["有购物车","有购物车","With cart","カートあり","Avec panier","Có giỏ hàng"],
["旧制作页","旧制作页","Old prep page","旧作成ページ","Ancienne page préparation","Trang pha chế cũ"],
["旧支付页","旧支付页","Old payment page","旧決済ページ","Ancienne page paiement","Trang thanh toán cũ"],
["暂停服务","暂停服务","Out of service","サービス停止","Hors service","Tạm ngưng phục vụ"],
["流程页面","流程页面","Flow pages","フローページ","Pages du parcours","Các trang luồng"],
["演示动作","演示动作","Demo actions","デモ操作","Actions démo","Thao tác demo"],
["演示操作","演示操作","Demo action","デモ操作","Action démo","Thao tác demo"],
["状态切换","状态切换","State switch","状態切替","Changement d'état","Chuyển trạng thái"],
["现金支付","现金支付","Cash payment","現金決済","Paiement espèces","Thanh toán tiền mặt"],
["直接结账","直接结账","Checkout now","直接決済","Payer directement","Thanh toán ngay"],
["确认订单","确认订单","Confirm order","注文確認","Confirmer la commande","Xác nhận đơn hàng"],
["等待制作","等待制作","Awaiting preparation","作成待ち","En attente","Chờ pha chế"],
["联系电话","联系电话","Contact phone","連絡先電話","Téléphone contact","Điện thoại liên hệ"],
["订单信息","订单信息","Order info","注文情報","Infos commande","Thông tin đơn hàng"],
["订单金额","订单金额","Order amount","注文金額","Montant commande","Giá trị đơn hàng"],
["订单号","订单号","Order no.","注文番号","N° de commande","Mã đơn hàng"],
["订单总金额","订单总金额","Order total","注文合計","Total commande","Tổng đơn hàng"],
["跳到末杯","跳到末杯","Jump to last cup","最後のカップへ","Aller au dernier gobelet","Đến ly cuối"],
["通用兜底","通用兜底","General fallback","一般フォールバック","Repli général","Dự phòng chung"],
["重新选购","重新选购","Shop again","再選択","Choisir à nouveau","Chọn lại"],
["请重新选购","请重新选购","Please select again","再選択してください","Veuillez choisir à nouveau","Vui lòng chọn lại"],
["页面标题","页面标题","Page title","ページタイトル","Titre de page","Tiêu đề trang"],
["上线前移除","上线前移除","Remove before launch","公開前に削除","À retirer avant mise en ligne","Xóa trước khi phát hành"],
["主稿：首页","主稿：首页","Master: Home","マスター：ホーム","Principal : Accueil","Bản chính: Trang chủ"],
["主稿：商品网格与购物车","主稿：商品网格与购物车","Master: product grid and cart","マスター：商品グリッドとカート","Principal : grille et panier","Bản chính: lưới sản phẩm và giỏ"],
["主稿：1/2/3 杯与待取走","主稿：1/2/3 杯与待取走","Master: 1/2/3 cups and pickup","マスター：1/2/3杯と受取","Principal : 1/2/3 gobelets","Bản chính: 1/2/3 ly và lấy ly"],
["主稿：订单/支付选择/结果弹窗/现金动画","主稿：订单/支付选择/结果弹窗/现金动画","Master: order/payment/result/cash","マスター：注文/決済/結果/現金","Principal : commande/paiement/résultat/espèces","Bản chính: đơn hàng/thanh toán/kết quả/tiền mặt"],
["加入购物车","加入购物车","Add to cart","カートに追加","Ajouter au panier","Thêm vào giỏ"],
["取杯口占用","取杯口占用","Cup slot occupied","取出し口占有","Emplacement occupé","Khe lấy ly bị chiếm"],
["打开取杯口","打开取杯口","Open cup slot","取出し口を開ける","Ouvrir l'emplacement","Mở khe lấy ly"],
["取杯口已打开（演示）","取杯口已打开（演示）","Cup slot opened (demo)","取出し口を開きました（デモ）","Emplacement ouvert (démo)","Khe lấy ly đã mở (demo)"],
["备份目录内","备份目录内","In backup folder","バックアップ内","Dans le dossier backup","Trong thư mục sao lưu"],
["旧首页快照","旧首页快照","Old home snapshot","旧ホームスナップショット","Ancien aperçu Accueil","Ảnh trang chủ cũ"],
["早期比例稿","早期比例稿","Early ratio draft","初期比率稿","Premier brouillon de ratio","Bản tỷ lệ sớm"],
["末杯待取走","末杯待取走","Last cup ready","最終カップ受取待ち","Dernier gobelet à retirer","Ly cuối chờ lấy"],
["机器 ID","机器 ID","Machine ID","機器ID","ID machine","ID máy"],
["独立设计稿","独立设计稿","Standalone design","独立デザイン稿","Maquette autonome","Bản thiết kế riêng"],
["请扫码支付","请扫码支付","Please scan to pay","スキャンして決済してください","Veuillez scanner pour payer","Vui lòng quét để thanh toán"],
["请使用 VietQR 扫描二维码","请使用 VietQR 扫描二维码","Please scan with VietQR","VietQRでスキャンしてください","Veuillez scanner avec VietQR","Vui lòng quét bằng VietQR"],
["请使用 Momo Pay 扫描二维码","请使用 Momo Pay 扫描二维码","Please scan with Momo Pay","Momo Payでスキャンしてください","Veuillez scanner avec Momo Pay","Vui lòng quét bằng Momo Pay"],
["请刷卡支付","请刷卡支付","Please tap your card","カードをタッチしてください","Veuillez présenter votre carte","Vui lòng quẹt thẻ"],
["请投入现金","请投入现金","Please insert cash","現金を投入してください","Veuillez insérer des espèces","Vui lòng nạp tiền mặt"],
["请支付现金","请支付现金","Please pay in cash","現金でお支払いください","Veuillez payer en espèces","Vui lòng trả bằng tiền mặt"],
["配置探索稿","配置探索稿","Config exploration","設定探求稿","Brouillon de configuration","Bản khám phá cấu hình"],
["需要帮助？","需要帮助？","Need help?","ヘルプが必要ですか？","Besoin d'aide ?","Cần trợ giúp?"],
["制作阶段切换","制作阶段切换","Prep stage switch","作成段階切替","Changement d'étape","Chuyển giai đoạn pha chế"],
["当前页面状态","当前页面状态","Current page state","現在のページ状態","État actuel de la page","Trạng thái trang hiện tại"],
["故障页面切换","故障页面切换","Fault page switch","故障ページ切替","Changement de page d'erreur","Chuyển trang lỗi"],
["订单制作进度","订单制作进度","Order progress","注文作成進捗","Progression de la commande","Tiến độ đơn hàng"],
["请先取走杯子","请先取走杯子","Please take the cup first","先にカップを取ってください","Veuillez d'abord retirer le gobelet","Vui lòng lấy ly trước"],
["首页元素检查","首页元素检查","Home element check","ホーム要素チェック","Vérification des éléments Accueil","Kiểm tra phần tử trang chủ"],
["下一杯：冰拿铁","下一杯：冰拿铁","Next: Iced Latte","次：アイスラテ","Suivant : Café au lait glacé","Ly tiếp: Latte đá"],
["中杯 · 冰饮","中杯 · 冰饮","Medium · Iced","ミディアム · アイス","Moyen · Froid","Vừa · Đá"],
["单类故障独立页","单类故障独立页","Single fault page","単一故障独立ページ","Page d'erreur unique","Trang lỗi đơn lẻ"],
["单类故障独立页（用户保留）","单类故障独立页（用户保留）","Single fault page (kept by user)","単一故障独立ページ（ユーザー保持）","Page d'erreur unique (conservée)","Trang lỗi đơn lẻ (người dùng giữ)"],
["旧版故障聚合页","旧版故障聚合页","Old combined fault page","旧版故障集約ページ","Ancienne page groupée","Trang lỗi tổng hợp cũ"],
["设备正在初始化","设备正在初始化","Machine is initializing","機器を初期化中","La machine s'initialise","Máy đang khởi tạo"],
["设备正在准备，请稍候。准备完成后即可继续购买。","设备正在准备，请稍候。准备完成后即可继续购买。","Machine is getting ready, please wait. You can purchase once ready.","機器を準備中です。完了後にお買い物いただけます。","La machine se prépare, veuillez patienter.","Máy đang chuẩn bị, vui lòng đợi."],
["重置 5 分钟","重置 5 分钟","Reset 5 min","5分にリセット","Réinitialiser 5 min","Đặt lại 5 phút"],
["饮品正在制作中","饮品正在制作中","Preparing your drink","ドリンクを作成中","Préparation de votre boisson","Đang pha chế đồ uống"],
["正在为您制作饮品","正在为您制作饮品","Preparing your drink","ドリンクを作成中","Préparation de votre boisson","Đang pha chế đồ uống"],
["全部显示（36）","全部显示（36）","Show all (36)","すべて表示（36）","Tout afficher (36)","Hiện tất cả (36)"],
["出货页 · 杯数","出货页 · 杯数","Dispensing · cups","出荷ページ · カップ数","Distribution · gobelets","Trang xuất · số ly"],
["出货页 · 阶段","出货页 · 阶段","Dispensing · stage","出荷ページ · 段階","Distribution · étape","Trang xuất · giai đoạn"],
["初始化 / 忙碌","初始化 / 忙碌","Initializing / Busy","初期化 / 準備中","Initialisation / Occupé","Khởi tạo / Bận"],
["只看保留（10）","只看保留（10）","Kept only (10)","保持のみ（10）","Conservés seulement (10)","Chỉ giữ lại (10)"],
["只看已移除（26）","只看已移除（26）","Removed only (26)","削除済みのみ（26）","Supprimés seulement (26)","Chỉ đã xóa (26)"],
["支付页 · 方式","支付页 · 方式","Payment · method","決済ページ · 方法","Paiement · moyen","Trang thanh toán · cách thức"],
["支付页 · 状态","支付页 · 状态","Payment · status","決済ページ · 状態","Paiement · statut","Trang thanh toán · trạng thái"],
["故障页 · 卡杯","故障页 · 卡杯","Fault · cup jam","故障ページ · カップ詰まり","Erreur · gobelet bloqué","Lỗi · kẹt ly"],
["故障页 · 忙碌","故障页 · 忙碌","Fault · busy","故障ページ · 準備中","Erreur · occupé","Lỗi · bận"],
["故障页 · 清洗","故障页 · 清洗","Fault · cleaning","故障ページ · 洗浄中","Erreur · nettoyage","Lỗi · vệ sinh"],
["故障页 · 支付异常","故障页 · 支付异常","Fault · payment error","故障ページ · 決済エラー","Erreur · paiement","Lỗi · thanh toán"],
["故障页 · 暂停服务","故障页 · 暂停服务","Fault · out of service","故障ページ · サービス停止","Erreur · hors service","Lỗi · tạm ngưng"],
["故障页 · 订单异常","故障页 · 订单异常","Fault · order error","故障ページ · 注文エラー","Erreur · commande","Lỗi · đơn hàng"],
["故障页 · 六类错误状态","故障页 · 六类错误状态","Fault · six error states","故障ページ · 6種類のエラー","Erreur · six états","Lỗi · sáu trạng thái"],
["全部错误状态","全部错误状态","All error states","すべてのエラー状態","Tous les états d'erreur","Tất cả trạng thái lỗi"],
["流程页面与状态","流程页面与状态","Flow pages & states","フローページと状態","Pages et états du parcours","Các trang và trạng thái luồng"],
["欢迎页","欢迎页","Welcome page","ウェルカムページ","Page d'accueil","Trang chào"],
["制作页","制作页","Preparation page","制作ページ","Page de préparation","Trang pha chế"],
["1 杯","1 杯","1 cup","1カップ","1 gobelet","1 ly"],
["2 杯","2 杯","2 cups","2カップ","2 gobelets","2 ly"],
["3 杯","3 杯","3 cups","3カップ","3 gobelets","3 ly"],
["支付不可用","支付不可用","Payment unavailable","決済利用不可","Paiement indisponible","Thanh toán không khả dụng"],
["支付超时 / 取消","支付超时 / 取消","Payment timeout / cancelled","決済タイムアウト / キャンセル","Paiement expiré / annulé","Thanh toán hết hạn / đã hủy"],
["制作失败 · 已支付","制作失败 · 已支付","Preparation failed · paid","制作失敗 · 支払済み","Échec de préparation · payé","Pha chế thất bại · đã thanh toán"],
["制作失败 · 未支付","制作失败 · 未支付","Preparation failed · unpaid","制作失敗 · 未払い","Échec de préparation · non payé","Pha chế thất bại · chưa thanh toán"],
["故障页 · 状态栏版 · 轨道徽章","故障页 · 状态栏版 · 轨道徽章","Fault · status bar · track badge","故障ページ · ステータスバー版","Erreur · barre d'état","Lỗi · thanh trạng thái"],
["暂时无法提供服务","暂时无法提供服务","Temporarily unavailable","一時的にサービス不可","Indisponible temporairement","Tạm thời không phục vụ"],
["暂时无法支付","暂时无法支付","Payment temporarily unavailable","一時的に決済不可","Paiement temporairement indisponible","Tạm thời không thanh toán được"],
["欢迎页新方案 1","欢迎页新方案 1","Welcome design 1","ウェルカム新案1","Nouvelle conception Accueil 1","Thiết kế chào mừng 1"],
["欢迎页新方案 2 · 2×2 网格","欢迎页新方案 2 · 2×2 网格","Welcome design 2 · 2×2 grid","ウェルカム新案2 · 2×2グリッド","Conception Accueil 2 · grille 2×2","Thiết kế chào mừng 2 · lưới 2×2"],
["整机 · 暂停服务","整机 · 暂停服务","Machine · out of service","本体 · サービス停止","Machine · hors service","Máy · tạm ngưng"],
["结账页 · 3:7","结账页 · 3:7","Checkout · 3:7","決済ページ · 3:7","Paiement · 3:7","Thanh toán · 3:7"],
["结账页 · 4:6","结账页 · 4:6","Checkout · 4:6","決済ページ · 4:6","Paiement · 4:6","Thanh toán · 4:6"],
["结账页 · 2.5:7.5","结账页 · 2.5:7.5","Checkout · 2.5:7.5","決済ページ · 2.5:7.5","Paiement · 2.5:7.5","Thanh toán · 2.5:7.5"],
["结账页 · 3.5:6.5","结账页 · 3.5:6.5","Checkout · 3.5:6.5","決済ページ · 3.5:6.5","Paiement · 3.5:6.5","Thanh toán · 3.5:6.5"],
["结账页比例方案 A","结账页比例方案 A","Checkout ratio A","決済比率案A","Option de ratio A","Tỷ lệ thanh toán A"],
["结账页 · 方案 2","结账页 · 方案 2","Checkout · design 2","決済ページ · 案2","Paiement · option 2","Thanh toán · thiết kế 2"],
["结账页方案 A-1 · 大整体按钮","结账页方案 A-1 · 大整体按钮","Checkout A-1 · large button","決済案A-1 · 大ボタン","Paiement A-1 · grand bouton","Thanh toán A-1 · nút lớn"],
["被淘汰的欢迎页方案","被淘汰的欢迎页方案","Discarded welcome designs","却下されたウェルカム案","Conceptions Accueil écartées","Thiết kế chào mừng bị loại"],
["被淘汰的语言方案","被淘汰的语言方案","Discarded language designs","却下された言語案","Conceptions de langue écartées","Thiết kế ngôn ngữ bị loại"],
["订单 / 制作异常","订单 / 制作异常","Order / prep error","注文 / 作成エラー","Erreur commande / préparation","Lỗi đơn hàng / pha chế"],
["设计已内联进欢迎页","设计已内联进欢迎页","Design inlined in welcome page","デザインはウェルカムページに内蔵","Conception intégrée à l'accueil","Thiết kế đã nhúng trong trang chào mừng"],
["设备正在清洗，请稍后","设备正在清洗，请稍后","Machine is cleaning, please wait","機器を洗浄中です。しばらくお待ちください。","La machine est en nettoyage, veuillez patienter","Máy đang vệ sinh, vui lòng đợi"],
["清洗结束后即可继续购买","清洗结束后即可继续购买","You can purchase again after cleaning","洗浄終了後にお買い物いただけます","Achats possibles après le nettoyage","Có thể mua lại sau khi vệ sinh"],
["已按你的清单完成清理：","已按你的清单完成清理：","Cleanup completed per your list:","リストに従って清理しました：","Nettoyage effectué selon votre liste :","Đã dọn dẹp theo danh sách của bạn:"],
["支付方式 / 状态切换","支付方式 / 状态切换","Payment method / status switch","決済方法 / 状態切替","Moyen / statut de paiement","Chuyển phương thức / trạng thái"],
["现金余额 · DEMO","现金余额 · DEMO","Cash balance · DEMO","現金残高 · DEMO","Solde espèces · DEMO","Số dư tiền mặt · DEMO"],
["商品展示页 · 方案 C","商品展示页 · 方案 C","Product page · design C","商品ページ · 案C","Page produit · option C","Trang sản phẩm · thiết kế C"],
["支付页 · 三种支付方式","支付页 · 三种支付方式","Payment · three methods","決済ページ · 3つの方法","Paiement · trois moyens","Trang thanh toán · ba phương thức"],
["竖屏全流程 · 状态切换","竖屏全流程 · 状态切换","Portrait flow · state switch","縦画面フロー · 状態切替","Parcours portrait · changement d'état","Luồng dọc · chuyển trạng thái"],
["二次配置 · 全宽纵向面板","二次配置 · 全宽纵向面板","Second config · full-width panel","二次設定 · 全幅パネル","Config 2 · panneau pleine largeur","Cấu hình lần 2 · bảng toàn rộng"],
["二次配置 · 左右分栏卡片","二次配置 · 左右分栏卡片","Second config · split cards","二次設定 · 左右分割カード","Config 2 · cartes fractionnées","Cấu hình lần 2 · thẻ chia đôi"],
["二次配置 · 紧凑方案 1","二次配置 · 紧凑方案 1","Second config · compact 1","二次設定 · コンパクト1","Config 2 · compact 1","Cấu hình lần 2 · gọn 1"],
["二次配置 · 紧凑方案 2","二次配置 · 紧凑方案 2","Second config · compact 2","二次設定 · コンパクト2","Config 2 · compact 2","Cấu hình lần 2 · gọn 2"],
["投入 20,000 VND","投入 20,000 VND","Insert 20,000 VND","20,000 VND を投入","Insérer 20 000 VND","Nạp 20.000 ₫"],
["投入 50,000 VND","投入 50,000 VND","Insert 50,000 VND","50,000 VND を投入","Insérer 50 000 VND","Nạp 50.000 ₫"],
["语言控件设计 1 · 弧形","语言控件设计 1 · 弧形","Language control 1 · arc","言語コントロール1 · 弧状","Contrôle langue 1 · arc","Điều khiển ngôn ngữ 1 · cung"],
["语言控件设计 2 · 白卡列表","语言控件设计 2 · 白卡列表","Language control 2 · card list","言語コントロール2 · カード列表","Contrôle langue 2 · liste","Điều khiển ngôn ngữ 2 · danh sách"],
["语言控件设计 3 · 横排胶囊","语言控件设计 3 · 横排胶囊","Language control 3 · pill row","言語コントロール3 · カプセル列","Contrôle langue 3 · pastilles","Điều khiển ngôn ngữ 3 · hàng nút"],
["请稍后再来或联系工作人员。","请稍后再来或联系工作人员。","Please try again later or contact staff.","後ほど再度お試しいただくか、スタッフにお問い合わせください。","Veuillez réessayer plus tard ou contacter le personnel.","Vui lòng thử lại sau hoặc liên hệ nhân viên."],
["商品目录已更新，请重新选购。","商品目录已更新，请重新选购。","Catalog updated, please select again.","商品カタログが更新されました。再選択してください。","Catalogue mis à jour, veuillez choisir à nouveau.","Danh mục đã cập nhật, vui lòng chọn lại."],
["欢迎页方案 1 · 语言横排","欢迎页方案 1 · 语言横排","Welcome 1 · language row","ウェルカム案1 · 言語横並び","Accueil 1 · ligne de langues","Chào mừng 1 · hàng ngôn ngữ"],
["欢迎页方案 2 · 语言面板","欢迎页方案 2 · 语言面板","Welcome 2 · language panel","ウェルカム案2 · 言語パネル","Accueil 2 · panneau de langues","Chào mừng 2 · bảng ngôn ngữ"],
["比例稿，含旧 DEMO 面板","比例稿，含旧 DEMO 面板","Ratio draft with old DEMO panel","比率稿（旧DEMOパネル付き）","Brouillon de ratio avec ancien panneau DEMO","Bản tỷ lệ có DEMO panel cũ"],
["旧支付页，含旧 DEMO 面板","旧支付页，含旧 DEMO 面板","Old payment page with old DEMO panel","旧決済ページ（旧DEMOパネル付き）","Ancienne page paiement avec ancien panneau DEMO","Trang thanh toán cũ có DEMO panel cũ"],
["非常抱歉，设备目前正在维护中。","非常抱歉，设备目前正在维护中。","Sorry, the machine is under maintenance.","申し訳ございません。現在メンテナンス中です。","Désolé, la machine est en maintenance.","Xin lỗi, máy đang được bảo trì."],
["出货中页 · 制作 / 取走状态","出货中页 · 制作 / 取走状态","Dispensing · prep / pickup status","出荷中ページ · 作成 / 受取状態","Distribution · préparation / retrait","Trang xuất · trạng thái pha chế / lấy"],
["订单杯数（最多 3 杯，每杯竖排）","订单杯数（最多 3 杯，每杯竖排）","Cup count (max 3, vertical list)","カップ数（最大3、縦並び）","Nombre de gobelets (max 3, liste verticale)","Số ly (tối đa 3, danh sách dọc)"],
["下轮 DEMO 故障页入口，七类可切换","下轮 DEMO 故障页入口，七类可切换","Next DEMO fault entry, seven states","次回DEMO故障ページ入口、7状態切替","Prochaine entrée DEMO erreurs, sept états","Mục DEMO lỗi tiếp theo, bảy trạng thái"],
["购物车最多 3 件，请先结算或删除商品","购物车最多 3 件，请先结算或删除商品","Cart max 3 items, checkout or remove first","カートは最大3点。決済または削除してください。","Panier limité à 3 articles, payez ou supprimez","Giỏ tối đa 3 món, hãy thanh toán hoặc xóa"],
["本次操作未完成，您可以重试或返回商品页。","本次操作未完成，您可以重试或返回商品页。","This action wasn't completed; you can retry or return to products.","操作が完了しませんでした。再試行または商品ページへ戻れます。","Action non terminée ; réessayez ou retournez aux produits.","Thao tác chưa xong; thử lại hoặc về trang sản phẩm."],
["本次操作未完成，您可以重试或返回商品页。","本次操作未完成，您可以重试或返回商品页。","This action wasn't completed; you can retry or return to products.","操作が完了しませんでした。再試行または商品ページへ戻れます。","Action non terminée ; réessayez ou retournez aux produits.","Thao tác chưa xong; thử lại hoặc về trang sản phẩm."],
["故障页面 · 点击左上角 LOGO 可再次打开","故障页面 · 点击左上角 LOGO 可再次打开","Fault page · tap top-left logo to reopen","故障ページ · 左上ロゴで再表示","Page d'erreur · touchez le logo en haut à gauche","Trang lỗi · chạm logo góc trái để mở lại"],
["阶段直达 · 点击左上角 LOGO 可再次打开","阶段直达 · 点击左上角 LOGO 可再次打开","Jump to stage · tap top-left logo to reopen","段階へ直行 · 左上ロゴで再表示","Accès étape · touchez le logo en haut à gauche","Đến giai đoạn · chạm logo góc trái để mở lại"],
["取杯口内有多余的杯子。请先取走杯子，再继续购买。","取杯口内有多余的杯子。请先取走杯子，再继续购买。","There's an extra cup in the slot. Please remove it first.","取出し口に余分なカップがあります。先に取り出してください。","Un gobelet supplémentaire est présent. Retirez-le d'abord.","Có ly thừa trong khe. Vui lòng lấy ra trước."],
["把订单号或机器 ID 告诉工作人员，我们能立刻查到这一单。","把订单号或机器 ID 告诉工作人员，我们能立刻查到这一单。","Give staff the order or machine ID and we'll find this order right away.","注文番号または機器IDをスタッフにお伝えください。すぐに確認できます。","Donnez le numéro de commande ou l'ID machine au personnel.","Đưa mã đơn hoặc ID máy cho nhân viên để tra cứu ngay."],
["横版元素 · 双海报轮播 · 开始居中偏下 · 英国旗语言入口","横版元素 · 双海报轮播 · 开始居中偏下 · 英国旗语言入口","Landscape elements · dual poster carousel · Start centered lower · UK flag language entry","横版要素 · ポスター2枚切替 · 開始ボタン中央下 · 英国旗言語入口","Éléments paysage · carrousel · Démarrer centré · drapeau UK","Thành phần ngang · hai áp phích · Bắt đầu giữa dưới · cờ Anh"],
["演示态：操作按钮只给出提示，不跳转真实页面；上线前移除整个调试浮窗。","演示态：操作按钮只给出提示，不跳转真实页面；上线前移除整个调试浮窗。","Demo mode: buttons only show a toast, no real navigation; remove the debug panel before launch.","デモモード：ボタンは通知のみ表示し実際に遷移しません。公開前にデバッグパネルを削除してください。","Mode démo : les boutons affichent seulement un message ; supprimez le panneau avant mise en ligne.","Chế độ demo: nút chỉ hiện thông báo; xóa bảng debug trước khi phát hành."],
["演示态：取走最后一杯后只给提示，不跳转真实首页；上线前移除整个调试浮窗。","演示态：取走最后一杯后只给提示，不跳转真实首页；上线前移除整个调试浮窗。","Demo mode: taking the last cup only shows a toast; remove the debug panel before launch.","デモモード：最後のカップを取っても通知のみ表示。公開前にデバッグパネルを削除してください。","Mode démo : prendre le dernier gobelet affiche seulement un message.","Chế độ demo: lấy ly cuối chỉ hiện thông báo; xóa bảng debug trước khi phát hành."],
["二维码只包含本次订单号与机器 ID，不含支付信息。请勿在电话中提供银行卡号或验证码。","二维码只包含本次订单号与机器 ID，不含支付信息。请勿在电话中提供银行卡号或验证码。","The QR contains only this order number and machine ID, no payment details. Never share card numbers or verification codes by phone.","QRコードには注文番号と機器IDのみ含まれ、決済情報はありません。電話でカード番号や認証コードを伝えないでください。","Le QR contient uniquement le numéro de commande et l'ID machine. Ne communiquez jamais vos numéros de carte par téléphone.","QR chỉ chứa mã đơn và ID máy, không có thông tin thanh toán. Không cung cấp số thẻ hoặc mã OTP qua điện thoại."],
["链路：广告页 → 商品选择 → 支付页 → 出货页。点击任意 chip 直达对应页面与状态。","链路：广告页 → 商品选择 → 支付页 → 出货页。点击任意 chip 直达对应页面与状态。","Flow: Ad → Products → Payment → Dispensing. Click any chip to jump to that page and state.","フロー：広告 → 商品選択 → 決済 → 出荷。チップを押すと該当ページと状態へ移動します。","Parcours : Publicité → Produits → Paiement → Distribution. Cliquez sur une pastille.","Luồng: Quảng cáo → Sản phẩm → Thanh toán → Xuất hàng. Nhấn chip để chuyển."],
["子目录保存了原 archive 下的 6 个文件，保持原有相对结构，取回时直接移回即可。本次未做 commit/push。","子目录保存了原 archive 下的 6 个文件，保持原有相对结构，取回时直接移回即可。本次未做 commit/push。","The subfolder keeps the six original archive files with their relative structure; move them back to restore. No commit/push was made.","サブフォルダーに元archiveの6ファイルを元の相対構造で保存しています。戻すときはそのまま移動してください。commit/pushは未実施です。","Le sous-dossier conserve les six fichiers archive d'origine ; aucun commit/push n'a été fait.","Thư mục con giữ 6 tệp archive gốc; chưa commit/push."],
["Fuji 竖屏 · 页面编号索引（最终版）","Fuji 竖屏 · 页面编号索引（最终版）","Fuji portrait · page index (final)","Fuji 縦画面 · ページ番号索引（最終版）","Fuji portrait · index des pages (final)","Fuji dọc · chỉ số trang (cuối)"],
["页面（点击打开）","页面（点击打开）","Page (click to open)","ページ（クリックで開く）","Page (cliquer pour ouvrir)","Trang (nhấn để mở)"],
["保留 10 个页面","保留 10 个页面","10 pages kept","10ページ保持","10 pages conservées","10 trang được giữ"],
["移除 26 个页面","移除 26 个页面","26 pages removed","26ページ削除","26 pages supprimées","26 trang đã xóa"],
["当前显示 10 / 36","当前显示 10 / 36","Showing 10 / 36","現在 10 / 36 を表示","Affichage 10 / 36","Đang hiện 10 / 36"],
["（全部移入","（全部移入","(All moved to","（すべて移動先：","(Tous déplacés vers","(Tất cả đã chuyển vào"],
["，可恢复）。点击文件名可打开；已移除项指向备份副本，点开即可预览或取回。","，可恢复）。点击文件名可打开；已移除项指向备份副本，点开即可预览或取回。",", recoverable). Click a filename to open; removed items link to backup copies you can preview or restore.",", 復元可能）。ファイル名をクリックして開きます。削除済み項目はバックアップ副本を指します。",", récupérables). Cliquez sur un nom de fichier ; les éléments supprimés pointent vers les sauvegardes.",", có thể khôi phục). Nhấn tên tệp để mở; mục đã xóa trỏ đến bản sao lưu."],
["Machine ID:","机器 ID：","Machine ID:","機械ID：","ID machine :","ID máy:"],
["Contact:","联系电话：","Contact:","連絡先：","Contact :","Liên hệ:"],
["DRINK PREPARATION","饮品制作","DRINK PREPARATION","ドリンク作成","PRÉPARATION BOISSON","PHA CHẾ ĐỒ UỐNG"],
["FRESHLY MADE FOR YOU","为您新鲜制作","FRESHLY MADE FOR YOU","フレッシュに作成","FRAÎCHEMENT PRÉPARÉ POUR VOUS","PHA CHẾ TƯƠI CHO BẠN"],
["VND","VND","VND","VND","VND","₫"],
["种可用方式","种可用方式","methods available","種類の方法","moyens disponibles","phương thức"],
["演示态：","演示态：","Demo mode:","デモモード：","Mode démo :","Chế độ demo:"],
["秒后进入制作页面…","秒后进入制作页面…","s until the prep page opens…","秒後に作成ページへ…","s avant la page de préparation…","giây nữa đến trang pha chế…"],
["正在为您制作第","正在为您制作第","Preparing cup","を作成中：","Préparation du gobelet","Đang pha chế ly"],
["请取走第","请取走第","Please take cup","カップ目をお受け取りください","Veuillez prendre le gobelet","Vui lòng lấy ly"],
["共","共","Total","合計","Total","Tổng"],
["杯","杯","cups","杯","gobelets","ly"],
["件商品","件商品","items","点","articles","món"],
["已选","已选","selected","選択中","sélectionnés","đã chọn"],
["查看制作进度","查看制作进度","View prep progress","作成進捗を見る","Voir la progression","Xem tiến độ pha chế"],
["重新支付","重新支付","Pay again","再決済","Payer à nouveau","Thanh toán lại"],
["已重新发起支付流程（演示）","已重新发起支付流程（演示）","Payment flow restarted (demo)","決済フローを再開しました（デモ）","Parcours de paiement relancé (démo)","Đã khởi động lại thanh toán (demo)"],
["已重新发起订单（演示）","已重新发起订单（演示）","Order restarted (demo)","注文を再開しました（デモ）","Commande relancée (démo)","Đã đặt lại đơn hàng (demo)"],
["本次支付未完成，请重新尝试","本次支付未完成，请重新尝试","Payment incomplete, please try again","決済が完了しませんでした。もう一度お試しください。","Paiement incomplet, veuillez réessayer","Thanh toán chưa xong, vui lòng thử lại"],
["支付已超时或订单已取消","支付已超时或订单已取消","Payment timed out or order cancelled","決済がタイムアウトするか注文がキャンセルされました","Paiement expiré ou commande annulée","Thanh toán hết hạn hoặc đơn đã hủy"],
["已返回商品页，请重新选购（演示）","已返回商品页，请重新选购（演示）","Back to products, please select again (demo)","商品ページに戻りました。再選択してください（デモ）","Retour aux produits, veuillez choisir à nouveau (démo)","Về trang sản phẩm, vui lòng chọn lại (demo)"],
["二维码加载失败","二维码加载失败","QR load failed","QRコード読み込み失敗","Échec du chargement du QR","Tải QR thất bại"],
["下单失败","下单失败","Order failed","注文失敗","Échec de commande","Đặt hàng thất bại"],
["出了点问题","出了点问题","Something went wrong","問題が発生しました","Une erreur est survenue","Đã xảy ra lỗi"],
["订单未能创建","订单未能创建","Order could not be created","注文を作成できませんでした","Commande non créée","Không thể tạo đơn hàng"],
["订单创建失败，请重试。如问题持续，请联系工作人员。","订单创建失败，请重试。如问题持续，请联系工作人员。","Order creation failed, please retry. If it persists, contact staff.","注文作成に失敗しました。再試行し、続く場合はスタッフへ。","Échec de création, réessayez ou contactez le personnel.","Tạo đơn thất bại, thử lại hoặc liên hệ nhân viên."],
["之前选择的商品不会保留，请重新挑选后下单。","之前选择的商品不会保留，请重新挑选后下单。","Previously selected items are not kept; please choose again and place a new order.","選択済みの商品は保持されません。再選択して注文してください。","Les articles précédents ne sont pas conservés ; veuillez recommencer.","Món đã chọn không được giữ, vui lòng chọn lại."],
["设备当前忙碌，请稍候。恢复后即可继续购买。","设备当前忙碌，请稍候。恢复后即可继续购买。","The machine is busy, please wait. You can purchase once it is available.","機器が準備中です。完了後にお買い物いただけます。","La machine est occupée, veuillez patienter.","Máy đang bận, vui lòng đợi."],
["设备暂停购买","设备暂停购买","Purchases paused","購入停止","Achats suspendus","Tạm ngưng mua hàng"],
["设备正在清洗，请稍后","设备正在清洗，请稍后","Machine is cleaning, please wait","機器を洗浄中です。しばらくお待ちください。","La machine est en nettoyage, veuillez patienter","Máy đang vệ sinh, vui lòng đợi"],
["当前支付服务不可用，请联系工作人员或稍后再试。","当前支付服务不可用，请联系工作人员或稍后再试。","Payment is currently unavailable; contact staff or try again later.","現在決済サービスを利用できません。スタッフに連絡するか後ほどお試しください。","Paiement indisponible, contactez le personnel ou réessayez plus tard.","Hiện không thể thanh toán; liên hệ nhân viên hoặc thử lại sau."],
["请重新结账。此前的支付二维码已失效，请勿重复支付。","请重新结账。此前的支付二维码已失效，请勿重复支付。","Please check out again. The previous QR code is no longer valid; do not pay twice.","再決済してください。以前のQRコードは無効です。二重支払いしないでください。","Veuillez payer à nouveau. L'ancien QR n'est plus valable ; ne payez pas deux fois.","Vui lòng thanh toán lại. QR cũ đã hết hạn, không trả hai lần."],
["请勿重复支付。本页不显示重试，也不会承诺自动退款。","请勿重复支付。本页不显示重试，也不会承诺自动退款。","Do not pay twice. This page offers no retry and does not promise an automatic refund.","二重支払いしないでください。再試行ボタンはなく、自動返金もお約束できません。","Ne payez pas deux fois. Aucun nouvel essai ni remboursement automatique promis.","Không trả hai lần. Trang này không có nút thử lại hay cam kết hoàn tiền."],
["重试将创建新的支付流程，请勿继续使用此前的支付二维码。","重试将创建新的支付流程，请勿继续使用此前的支付二维码。","Retrying starts a new payment flow; do not use the previous QR code.","再試行すると新しい決済フローが始まります。以前のQRは使わないでください。","Un nouvel essai crée un nouveau paiement ; n'utilisez pas l'ancien QR.","Thử lại sẽ tạo luồng mới; không dùng QR cũ."],
["操作未能完成，请重试或返回商品页。","操作未能完成，请重试或返回商品页。","Action could not be completed; retry or return to products.","操作が完了しませんでした。再試行または商品ページへ。","Action impossible ; réessayez ou retournez aux produits.","Thao tác chưa xong; thử lại hoặc về trang sản phẩm."],
["本次饮品未能完成制作，请返回后重新选购或联系工作人员。","本次饮品未能完成制作，请返回后重新选购或联系工作人员。","This drink could not be finished; please go back and select again or contact staff.","ドリンクを作成できませんでした。戻って再選択するかスタッフへ。","Boisson non terminée ; recommencez ou contactez le personnel.","Không pha chế được; vui lòng chọn lại hoặc liên hệ nhân viên."],
["本次饮品未能完成制作。您已支付的订单请勿重复支付，请联系工作人员处理。","本次饮品未能完成制作。您已支付的订单请勿重复支付，请联系工作人员处理。","This drink could not be finished. Do not pay again for the paid order; please contact staff.","ドリンクを作成できませんでした。お支払い済みの注文は二重支払いしないでください。","Boisson non terminée. Ne payez pas deux fois ; contactez le personnel.","Không pha chế được. Đơn đã thanh toán, không trả lại; liên hệ nhân viên."],
["饮品制作未完成","饮品制作未完成","Drink not finished","ドリンク未完成","Boisson non terminée","Đồ uống chưa hoàn thành"],
["感谢您的理解与支持","感谢您的理解与支持","Thank you for your understanding and support","ご理解とご協力に感謝します","Merci pour votre compréhension et votre soutien","Cảm ơn quý khách đã thông cảm và ủng hộ"],
["通用兜底","通用兜底","General fallback","一般フォールバック","Repli général","Dự phòng chung"],
["重置 5 分钟","重置 5 分钟","Reset 5 min","5分にリセット","Réinitialiser 5 min","Đặt lại 5 phút"],
["剩余时间","剩余时间","Time left","残り時間","Temps restant","Thời gian còn lại"],
["自动带出本单信息","自动带出本单信息","Filled from this order","本注文情報を自動入力","Rempli depuis cette commande","Tự động lấy từ đơn này"],
["清洗中","清洗中","Cleaning","洗浄中","Nettoyage","Đang vệ sinh"],
["取走后本次订单结束，返回首页","取走后本次订单结束，返回首页","Taking it ends this order and returns home","取ると注文が終了しホームに戻ります","Le retirer met fin à la commande et ramène à l'accueil","Lấy ly này sẽ kết thúc đơn và về trang chủ"],
["取走后将立即制作下一杯","取走后将立即制作下一杯","The next cup starts right after you take it","取ると次のカップを作成します","Le gobelet suivant démarre dès le retrait","Ly tiếp sẽ được pha ngay sau khi bạn lấy"],
["当前杯","当前杯","Current cup","現在のカップ","Gobelet en cours","Ly hiện tại"],
["后续杯","后续杯","Up next","次のカップ","Gobelets suivants","Các ly tiếp theo"],
["已取走","已取走","Taken","受け取り済み","Retiré","Đã lấy"],
["返回支付","返回支付","Back to payment","決済に戻る","Retour au paiement","Về thanh toán"],
["竖排","竖排","Vertical","縦並び","Vertical","Dọc"],
["订单杯数","订单杯数","Cup count","カップ数","Nombre de gobelets","Số ly"],
["每杯竖排","每杯竖排","one per row","1杯ずつ縦に","un par ligne","mỗi ly một hàng"],
["仅扫码","仅扫码","QR only","QRのみ","QR uniquement","Chỉ QR"],
["待取走","待取走","Ready to take","受取待ち","À retirer","Chờ lấy"],
["请选择支付方式","请选择支付方式","Please select a payment method","決済方法を選択してください","Veuillez choisir un moyen de paiement","Vui lòng chọn phương thức thanh toán"],
["请投入现金","请投入现金","Please insert cash","現金を投入してください","Veuillez insérer des espèces","Vui lòng nạp tiền mặt"],
["请选择","请选择","Please select","選択してください","Veuillez choisir","Vui lòng chọn"],
["扫码","扫码","QR scan","スキャン","Scan QR","Quét QR"],
["仅扫码","仅扫码","QR only","QRのみ","QR uniquement","Chỉ QR"]
];

var R=[
  [/正在为您制作第\s*(\d+)\s*\/\s*(\d+)\s*杯/g,{en:'Preparing cup $1 of $2',ja:'$1 / $2 杯目を作成中',fr:'Préparation du gobelet $1 sur $2',vi:'Đang pha chế ly $1 / $2'}],
  [/请取走第\s*(\d+)\s*杯/g,{en:'Please take cup $1',ja:'$1 杯目をお受け取りください',fr:'Veuillez prendre le gobelet $1',vi:'Vui lòng lấy ly $1'}],
  [/第\s*(\d+)\s*杯制作中/g,{en:'Cup $1 preparing',ja:'$1 杯目を作成中',fr:'Gobelet $1 en préparation',vi:'Ly $1 đang pha chế'}],
  [/第\s*(\d+)\s*杯待取走/g,{en:'Cup $1 ready',ja:'$1 杯目の受取待ち',fr:'Gobelet $1 à retirer',vi:'Ly $1 chờ lấy'}],
  [/共\s*(\d+)\s*杯/g,{en:'Total $1 cups',ja:'合計 $1 杯',fr:'$1 gobelets au total',vi:'Tổng $1 ly'}],
  [/共\s*(\d+)\s*件商品/g,{en:'$1 items total',ja:'合計 $1 点',fr:'$1 articles au total',vi:'Tổng $1 món'}],
  [/已选\s*(\d+)\s*件商品/g,{en:'$1 items selected',ja:'$1 点を選択中',fr:'$1 articles sélectionnés',vi:'Đã chọn $1 món'}],
  [/当前显示\s*(\d+)\s*\/\s*(\d+)/g,{en:'Showing $1 / $2',ja:'現在 $1 / $2 を表示',fr:'Affichage $1 / $2',vi:'Đang hiện $1 / $2'}],
  [/(\d+)\s*秒后进入制作页面/g,{en:'Prep page opens in $1 s',ja:'$1 秒後に作成ページへ',fr:'Page préparation dans $1 s',vi:'Trang pha chế sau $1 giây'}],
  [/([0-9,]+)\s*VND/g,{en:'$1 VND',ja:'$1 VND',fr:'$1 VND',vi:'$1 ₫'}],
  [/投入\s*([0-9,]+)\s*(?:VND|₫)/g,{en:'Insert $1 VND',ja:'$1 VND を投入',fr:'Insérer $1 VND',vi:'Nạp $1 ₫'}],
  [/待取走\(第?(\d+)杯?\)/g,{en:'Ready (cup $1)',ja:'受取待ち($1杯目)',fr:'À retirer (gobelet $1)',vi:'Chờ lấy (ly $1)'}],
  [/第?(\d+)杯/g,{en:'$1 cup',ja:'$1 杯',fr:'$1 gobelet',vi:'$1 ly'}],
  [/(\d+)\s*杯/g,{en:'$1 cups',ja:'$1 杯',fr:'$1 gobelets',vi:'$1 ly'}],
  [/保留\s*(\d+)\s*个页面/g,{en:'$1 pages kept',ja:'$1 ページ保持',fr:'$1 pages conservées',vi:'$1 trang được giữ'}],
  [/移除\s*(\d+)\s*个页面/g,{en:'$1 pages removed',ja:'$1 ページ削除',fr:'$1 pages supprimées',vi:'$1 trang đã xóa'}]
];
function normalize(x){x=String(x||'').toLowerCase().replace(/_/g,'-');return LEGACY[x]||(LANGS.indexOf(x)>=0?x:'zh');}
function detect(){
  var q=new URLSearchParams(location.search).get('lang');
  var saved='';try{saved=localStorage.getItem(KEY)||'';}catch(e){}
  return normalize(q||saved||'zh');
}
var lang=detect();
try{localStorage.setItem(KEY,lang);}catch(e){}
var table={};
P.forEach(function(row){table[row[0]]={zh:row[1],en:row[2],ja:row[3],fr:row[4],vi:row[5]};});
var keys=Object.keys(table).sort(function(a,b){return b.length-a.length;});
function conv(str){
  if(!str||typeof str!=='string')return str;
  if(!/[\u4e00-\u9fff]/.test(str)&&!/Machine ID|Contact|DRINK PREPARATION|FRESHLY MADE|VND|English|Français|Tiếng Việt|日本語|简体中文/.test(str))return str;
  var out=str;
  // 1) 先做整句精确匹配（最长优先），避免被短 pattern 打断
  var trimmed=out.trim();
  if(table[trimmed]){
    var ev=table[trimmed][lang];
    if(ev)out=out.replace(trimmed,ev);
  }
  // 2) 带数字的整句 pattern
  R.forEach(function(p){
    var t=p[1][lang];if(!t)return;
    out=out.replace(p[0],function(){
      var m=arguments;
      return t.replace(/\$(\d)/g,function(_,i){return m[Number(i)]||'';});
    });
  });
  // 3) 子串替换（长键优先），覆盖嵌在长句里的短语
  keys.forEach(function(k){
    if(k.length<2)return;
    var v=table[k][lang];
    if(v&&v!==k&&out.indexOf(k)>=0)out=out.split(k).join(v);
  });
  if(lang==='vi')out=out.replace(/\bVND\b/g,'₫');
  return out;
}
var busy=false;
function apply(root){
  if(busy)return;busy=true;
  try{
    var d=root.nodeType===9?root:root.ownerDocument;
    if(!d||!d.createTreeWalker)return;
    var NF=(d.defaultView&&d.defaultView.NodeFilter)||window.NodeFilter;
    if(!NF)return;
    var w=d.createTreeWalker(root,NF.SHOW_TEXT,{
      acceptNode:function(n){
        var p=n.parentElement;
        if(!p||/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(p.tagName))return NF.FILTER_REJECT;
        if(p.closest&&p.closest('script,style,template,noscript'))return NF.FILTER_REJECT;
        return NF.FILTER_ACCEPT;
      }
    });
    var n,list=[];
    while(n=w.nextNode())list.push(n);
    list.forEach(function(node){
      var raw=node.textContent;
      if(!raw||raw.length>400)return;
      var next=conv(raw);
      if(next!==raw)node.textContent=next;
    });
    if(root.querySelectorAll){
      var els=root.querySelectorAll('[aria-label],[title],[placeholder]');
      Array.prototype.forEach.call(els,function(el){
        ['aria-label','title','placeholder'].forEach(function(a){
          var v=el.getAttribute(a);if(v){var nv=conv(v);if(nv!==v)el.setAttribute(a,nv);}
        });
      });
    }
  }finally{busy=false;}
}
function applyTitle(){
  try{document.title=conv(document.title);}catch(e){}
}
function setLang(next){
  next=normalize(next);
  try{localStorage.setItem(KEY,next);}catch(e){}
  var u=new URL(location.href);
  if(next==='zh')u.searchParams.delete('lang');else u.searchParams.set('lang',next);
  location.href=u.href;
}
function syncLangUI(){
  var flags={zh:'🇨🇳',en:'🇬🇧',ja:'🇯🇵',fr:'🇫🇷',vi:'🇻🇳'};
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'),function(b){
    var active=b.dataset.lang===lang;
    if('classList' in b)b.classList.toggle('is-active',active);
    if(active)b.setAttribute('aria-pressed','true');else b.removeAttribute('aria-pressed');
  });
  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn .flag,#langBtn .flag'),function(f){
    f.textContent=flags[lang]||flags.zh;
  });
}
function boot(){
  document.documentElement.setAttribute('lang',lang==='zh'?'zh-CN':lang);
  apply(document);
  applyTitle();
  syncLangUI();
  try{
    var mo=new MutationObserver(function(ms){
      ms.forEach(function(m){
        if(m.type==='childList'){
          Array.prototype.forEach.call(m.addedNodes,function(n){
            if(n.nodeType===1)apply(n);else if(n.nodeType===3)apply(n);
          });
          if(m.target&&m.target.nodeType===1)apply(m.target);
        }
        else if(m.type==='characterData'&&m.target.nodeType===3)apply(m.target);
      });
      syncLangUI();
    });
    mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
    setTimeout(function(){apply(document);syncLangUI();},800);
    setTimeout(function(){apply(document);syncLangUI();},2000);
  }catch(e){}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-lang]');
    if(b&&b.dataset.lang){e.preventDefault();e.stopPropagation();setLang(b.dataset.lang);}
  },true);
}
window.FujiI18n={lang:lang,langs:LANGS,names:NAMES[lang],t:conv,apply:apply,setLang:setLang,normalize:normalize};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

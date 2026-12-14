# Christmas Quest: bảng câu hỏi và đáp án

Tệp này được tạo tự động từ `data/christmas-quest.json`. Muốn sửa câu hỏi, sửa tệp JSON rồi chạy `node tools/quest-table.node.js`.

## Toán / Maths

### Câu 1 (t1) – Tập hợp

Lớp 10A có 40 bạn. 25 bạn thích bánh khúc cây, 22 bạn thích sô-cô-la nóng, 12 bạn thích cả hai. Có bao nhiêu bạn không thích món nào?

*Class 10A has 40 students. 25 like yule log cake, 22 like hot chocolate, and 12 like both. How many like neither?*

| | Tiếng Việt | English |
|---|---|---|
| A | 3 | 3 |
| B ✅ | 5 | 5 |
| C | 7 | 7 |
| D | 12 | 12 |

**Đáp án: B.** Số bạn thích ít nhất một món: 25 + 22 − 12 = 35. Phải trừ 12 vì các bạn thích cả hai đã bị đếm hai lần. Còn lại 40 − 35 = 5 bạn.

*Students who like at least one: 25 + 22 − 12 = 35. We subtract 12 because those who like both were counted twice. That leaves 40 − 35 = 5.*

### Câu 2 (t2) – Hệ thức lượng trong tam giác

Từ kho quà A, nhà B cách 5 km, nhà C cách 8 km và góc BAC bằng 60°. Hai nhà B và C cách nhau bao xa theo đường thẳng?

*From the gift store A, house B is 5 km away, house C is 8 km away, and angle BAC is 60°. How far apart are B and C in a straight line?*

| | Tiếng Việt | English |
|---|---|---|
| A | 13 km | 13 km |
| B | khoảng 11,4 km | about 11.4 km |
| C | khoảng 9,4 km | about 9.4 km |
| D ✅ | 7 km | 7 km |

**Đáp án: D.** Định lí côsin: BC<sup>2</sup> = 5<sup>2</sup> + 8<sup>2</sup> − 2·5·8·cos 60° = 25 + 64 − 40 = 49, nên BC = 7 km. Nếu ra khoảng 9,4 km thì bạn đã coi góc A là góc vuông.

*Law of cosines: BC<sup>2</sup> = 5<sup>2</sup> + 8<sup>2</sup> − 2·5·8·cos 60° = 25 + 64 − 40 = 49, so BC = 7 km. If you got about 9.4 km, you treated angle A as a right angle.*

### Câu 3 (t3) – Vectơ và toạ độ

Xe trượt tuyết bay theo vectơ (3; 4), rồi bay tiếp theo vectơ (5; −10), đơn vị km. Lúc này xe cách điểm xuất phát bao xa?

*A sleigh flies along the vector (3, 4) and then along (5, −10), in kilometres. How far is it from its starting point now?*

| | Tiếng Việt | English |
|---|---|---|
| A ✅ | 10 km | 10 km |
| B | 14 km | 14 km |
| C | khoảng 16,2 km | about 16.2 km |
| D | 2 km | 2 km |

**Đáp án: A.** Cộng hai vectơ: (3 + 5; 4 − 10) = (8; −6). Độ dài bằng √(8<sup>2</sup> + 6<sup>2</sup>) = √100 = 10 km. Khoảng 16,2 km là tổng quãng đường đã bay, không phải khoảng cách tới điểm xuất phát.

*Add the vectors: (3 + 5, 4 − 10) = (8, −6). Its length is √(8<sup>2</sup> + 6<sup>2</sup>) = √100 = 10 km. About 16.2 km is the total path flown, not the distance from the start.*

### Câu 4 (t4) – Thống kê

Số quà bảy bạn nhận được là 2, 3, 3, 4, 5, 6, 19. Muốn mô tả số quà của một bạn điển hình trong nhóm, nên dùng số nào?

*Seven friends received 2, 3, 3, 4, 5, 6 and 19 presents. Which number best describes a typical friend in the group?*

| | Tiếng Việt | English |
|---|---|---|
| A | Số trung bình, bằng 6, vì dùng đủ mọi số liệu | The mean, 6, because it uses every value |
| B | Số lớn nhất, bằng 19 | The maximum, 19 |
| C ✅ | Trung vị, bằng 4, vì 19 là giá trị bất thường | The median, 4, because 19 is an outlier |
| D | Khoảng biến thiên, bằng 17 | The range, 17 |

**Đáp án: C.** Số 19 kéo trung bình lên 42 : 7 = 6, dù năm trong bảy bạn nhận ít hơn 6 món. Trung vị là số đứng giữa khi đã xếp thứ tự, bằng 4, nên ít bị một giá trị quá lớn làm lệch.

*The 19 pulls the mean up to 42 ÷ 7 = 6, although five of the seven friends received fewer than 6. The median is the middle value in order, 4, so one huge value barely affects it.*

### Câu 5 (t5) – Tính tổng

Trong bài hát The Twelve Days of Christmas, ngày thứ n nhận n món loại mới và nhận lại đủ quà của những ngày trước: ngày 1 có 1 món, ngày 2 có 1 + 2 món, ngày 3 có 1 + 2 + 3 món. Sau 12 ngày, tổng cộng có bao nhiêu món?

*In The Twelve Days of Christmas, day n brings n gifts of a new kind plus everything from earlier days again: day 1 brings 1 gift, day 2 brings 1 + 2, day 3 brings 1 + 2 + 3. How many gifts arrive in all 12 days?*

| | Tiếng Việt | English |
|---|---|---|
| A | 78 | 78 |
| B ✅ | 364 | 364 |
| C | 144 | 144 |
| D | 650 | 650 |

**Đáp án: B.** Cộng số quà từng ngày: 1 + 3 + 6 + 10 + 15 + 21 + 28 + 36 + 45 + 55 + 66 + 78 = 364. Số 78 mới chỉ là quà của riêng ngày thứ 12. Tổng này vừa đúng mỗi ngày một món trong một năm, trừ đi một ngày.

*Add up each day: 1 + 3 + 6 + 10 + 15 + 21 + 28 + 36 + 45 + 55 + 66 + 78 = 364. The number 78 is only day 12 on its own. The total is one gift for every day of the year, minus one day.*

## Vật lí / Physics

### Câu 6 (l1) – Rơi tự do

Một quả châu tuột khỏi cành cao 1,8 m và rơi tự do. Lấy g = 10 m/s<sup>2</sup>. Bạn có bao lâu để kịp đỡ trước khi nó chạm sàn?

*A bauble slips from a branch 1.8 m high and falls freely. Take g = 10 m/s<sup>2</sup>. How long do you have to catch it before it hits the floor?*

| | Tiếng Việt | English |
|---|---|---|
| A | 0,36 s | 0.36 s |
| B | 1,8 s | 1.8 s |
| C ✅ | 0,6 s | 0.6 s |
| D | 0,18 s | 0.18 s |

**Đáp án: C.** Từ h = g·t<sup>2</sup>/2 suy ra t = √(2h/g) = √(3,6/10) = √0,36 = 0,6 s. Nếu chọn 0,36 s thì bạn đã quên lấy căn.

*From h = g·t<sup>2</sup>/2 we get t = √(2h/g) = √(3.6/10) = √0.36 = 0.6 s. If you chose 0.36 s, you forgot the square root.*

### Câu 7 (l2) – Chuyển động ném ngang

Xe trượt bay ngang với tốc độ 20 m/s ở độ cao 45 m thì một hộp quà rơi ra. Bỏ qua lực cản, lấy g = 10 m/s<sup>2</sup>. Hộp quà chạm đất cách vị trí rơi bao xa theo phương ngang?

*A sleigh flies horizontally at 20 m/s, 45 m above the ground, when a present falls out. Ignore air resistance and take g = 10 m/s<sup>2</sup>. How far does the present travel horizontally before landing?*

| | Tiếng Việt | English |
|---|---|---|
| A ✅ | 60 m | 60 m |
| B | 0 m, rơi thẳng xuống | 0 m, it drops straight down |
| C | 45 m | 45 m |
| D | 90 m | 90 m |

**Đáp án: A.** Theo phương thẳng đứng: t = √(2·45/10) = 3 s. Theo phương ngang hộp quà giữ nguyên tốc độ 20 m/s của xe, nên đi được 20·3 = 60 m. Quán tính khiến nó không rơi thẳng xuống.

*Vertically: t = √(2·45/10) = 3 s. Horizontally the present keeps the sleigh’s 20 m/s, so it covers 20·3 = 60 m. Inertia is why it does not drop straight down.*

### Câu 8 (l3) – Định luật 2 Newton

Xe trượt chở quà nặng 50 kg được kéo bằng lực nằm ngang 100 N trên mặt tuyết phẳng. Lực ma sát là 40 N. Gia tốc của xe bằng bao nhiêu?

*A 50 kg loaded sled is pulled across level snow by a horizontal force of 100 N. Friction is 40 N. What is its acceleration?*

| | Tiếng Việt | English |
|---|---|---|
| A | 2,8 m/s<sup>2</sup> | 2.8 m/s<sup>2</sup> |
| B | 2 m/s<sup>2</sup> | 2 m/s<sup>2</sup> |
| C | 0,8 m/s<sup>2</sup> | 0.8 m/s<sup>2</sup> |
| D ✅ | 1,2 m/s<sup>2</sup> | 1.2 m/s<sup>2</sup> |

**Đáp án: D.** Hợp lực theo phương ngang là 100 − 40 = 60 N. Gia tốc a = F/m = 60/50 = 1,2 m/s<sup>2</sup>. Con số 2 m/s<sup>2</sup> là khi quên lực ma sát.

*The net horizontal force is 100 − 40 = 60 N, so a = F/m = 60/50 = 1.2 m/s<sup>2</sup>. You get 2 m/s<sup>2</sup> only if you forget friction.*

### Câu 9 (l4) – Lực cản và chuyển động rơi

Rơi từ đám mây cao hàng nghìn mét, bông tuyết vẫn chạm tay bạn rất nhẹ. Vì sao nó không rơi càng lúc càng nhanh?

*A snowflake falls from a cloud thousands of metres up, yet lands gently on your hand. Why does it not keep getting faster?*

| | Tiếng Việt | English |
|---|---|---|
| A | Vì bông tuyết không chịu trọng lực | Because gravity does not act on a snowflake |
| B ✅ | Vì lực cản không khí tăng đến khi cân bằng trọng lực, sau đó nó rơi đều | Because air resistance grows until it balances the weight, after which the speed stays constant |
| C | Vì càng gần mặt đất, trọng lực càng yếu | Because gravity gets weaker closer to the ground |
| D | Vì không khí lạnh đẩy nó lên mạnh hơn trọng lực | Because cold air pushes it up harder than gravity pulls it down |

**Đáp án: B.** Tốc độ tăng thì lực cản cũng tăng. Khi lực cản và trọng lực cân bằng, hợp lực bằng 0 nên bông tuyết chuyển động thẳng đều, chỉ khoảng 1 đến 2 m/s. Nếu lực đẩy lên mạnh hơn trọng lực thì bông tuyết sẽ chậm lại rồi bay lên.

*As speed grows, so does drag. Once drag balances weight, the net force is zero and the flake falls at a constant speed, only about 1 to 2 m/s. If the upward push were stronger than gravity, the flake would slow down and then rise.*

### Câu 10 (l5) – Tổng hợp vận tốc

Trong không khí lặng gió, bông tuyết rơi đều 1,5 m/s. Gió thổi ngang 2 m/s cuốn nó theo. So với mặt đất, bông tuyết bay với tốc độ bao nhiêu?

*In still air a snowflake falls steadily at 1.5 m/s. A horizontal wind of 2 m/s carries it along. How fast does it move relative to the ground?*

| | Tiếng Việt | English |
|---|---|---|
| A | 3,5 m/s | 3.5 m/s |
| B | 0,5 m/s | 0.5 m/s |
| C ✅ | 2,5 m/s | 2.5 m/s |
| D | 2 m/s | 2 m/s |

**Đáp án: C.** Hai vận tốc vuông góc với nhau nên cộng theo quy tắc vectơ: √(1,5<sup>2</sup> + 2<sup>2</sup>) = √6,25 = 2,5 m/s. Chỉ cộng thẳng thành 3,5 m/s khi hai vận tốc cùng hướng.

*The two velocities are perpendicular, so add them as vectors: √(1.5<sup>2</sup> + 2<sup>2</sup>) = √6.25 = 2.5 m/s. Adding straight to 3.5 m/s works only when they point the same way.*

## Hóa học / Chemistry

### Câu 11 (h1) – Liên kết hydrogen

Bông tuyết có dạng sáu cánh vì trong nước đá, các phân tử H<sub>2</sub>O xếp thành mạng lục giác. Lực nào giữa các phân tử tạo ra kiểu sắp xếp đó?

*Snowflakes have six-fold symmetry because H<sub>2</sub>O molecules in ice form a hexagonal lattice. Which force between the molecules creates that arrangement?*

| | Tiếng Việt | English |
|---|---|---|
| A ✅ | Liên kết hydrogen | Hydrogen bonds |
| B | Liên kết ion | Ionic bonds |
| C | Liên kết kim loại | Metallic bonds |
| D | Liên kết cộng hoá trị không cực | Non-polar covalent bonds |

**Đáp án: A.** Nguyên tử H của phân tử này bị hút về nguyên tử O của phân tử bên cạnh: đó là liên kết hydrogen. Trong nước đá, mỗi phân tử liên kết hydrogen với bốn phân tử khác, tạo mạng rỗng hình lục giác. Cũng vì mạng rỗng mà nước đá nổi trên nước.

*An H atom of one molecule is attracted to the O atom of a neighbour: a hydrogen bond. In ice each molecule is hydrogen-bonded to four others, forming an open hexagonal lattice. That open structure is also why ice floats.*

### Câu 12 (h2) – Cân bằng phương trình hoá học

Nến làm từ paraffin, trong đó có C<sub>25</sub>H<sub>52</sub>. Khi cháy hoàn toàn: C<sub>25</sub>H<sub>52</sub> + x O<sub>2</sub> → 25 CO<sub>2</sub> + 26 H<sub>2</sub>O. Giá trị của x là bao nhiêu?

*Candles are made of paraffin, which contains C<sub>25</sub>H<sub>52</sub>. Complete combustion gives C<sub>25</sub>H<sub>52</sub> + x O<sub>2</sub> → 25 CO<sub>2</sub> + 26 H<sub>2</sub>O. What is x?*

| | Tiếng Việt | English |
|---|---|---|
| A | 76 | 76 |
| B | 51 | 51 |
| C | 26 | 26 |
| D ✅ | 38 | 38 |

**Đáp án: D.** Đếm nguyên tử O ở vế phải: 25·2 + 26·1 = 76. Mỗi phân tử O<sub>2</sub> có 2 nguyên tử nên x = 76 : 2 = 38.

*Count O atoms on the right: 25·2 + 26·1 = 76. Each O<sub>2</sub> molecule has 2 atoms, so x = 76 ÷ 2 = 38.*

### Câu 13 (h3) – Tính theo phương trình hoá học

Ánh sáng trắng của que pháo bông có phần nhờ magnesium cháy: 2Mg + O<sub>2</sub> → 2MgO. Đốt hết 2,4 g Mg thì thu được bao nhiêu gam MgO? (Mg = 24, O = 16)

*The white light of a sparkler comes partly from burning magnesium: 2Mg + O<sub>2</sub> → 2MgO. How many grams of MgO form when 2.4 g of Mg burns completely? (Mg = 24, O = 16)*

| | Tiếng Việt | English |
|---|---|---|
| A | 2,4 g | 2.4 g |
| B ✅ | 4,0 g | 4.0 g |
| C | 3,2 g | 3.2 g |
| D | 8,0 g | 8.0 g |

**Đáp án: B.** Số mol Mg là 2,4 : 24 = 0,1 mol. Tỉ lệ Mg và MgO là 1 : 1 nên có 0,1 mol MgO, khối lượng 0,1·40 = 4,0 g. Phần tăng thêm 1,6 g chính là oxygen lấy từ không khí.

*Moles of Mg: 2.4 ÷ 24 = 0.1 mol. The Mg to MgO ratio is 1 : 1, so there is 0.1 mol of MgO, with mass 0.1·40 = 4.0 g. The extra 1.6 g is oxygen taken from the air.*

### Câu 14 (h4) – Cấu hình electron

Biển đèn neon đỏ cam ở phố đêm Giáng sinh chứa khí neon (Z = 10). Vì sao neon hầu như không phản ứng với chất khác?

*Red-orange neon signs on a Christmas street contain neon gas (Z = 10). Why does neon hardly react with anything?*

| | Tiếng Việt | English |
|---|---|---|
| A | Vì nguyên tử neon không có electron | Because neon atoms have no electrons |
| B | Vì neon là kim loại rất bền | Because neon is a very stable metal |
| C ✅ | Vì lớp electron ngoài cùng đã đủ 8 electron | Because its outer electron shell already holds 8 electrons |
| D | Vì neon nặng hơn không khí | Because neon is heavier than air |

**Đáp án: C.** Cấu hình electron của neon là 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>: lớp ngoài cùng có 2 + 6 = 8 electron, rất bền vững, nên nguyên tử không có xu hướng nhường, nhận hay góp chung electron.

*Neon’s configuration is 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>: the outer shell holds 2 + 6 = 8 electrons, a very stable arrangement, so the atom has no tendency to give, take or share electrons.*

### Câu 15 (h5) – Phản ứng oxi hoá – khử

Túi sưởi tay ấm lên nhờ bột sắt phản ứng với oxygen, có thể viết gọn: 4Fe + 3O<sub>2</sub> → 2Fe<sub>2</sub>O<sub>3</sub>. Trong phản ứng này, sắt đóng vai trò gì?

*Hand warmers heat up because iron powder reacts with oxygen, simplified as 4Fe + 3O<sub>2</sub> → 2Fe<sub>2</sub>O<sub>3</sub>. What is the role of iron here?*

| | Tiếng Việt | English |
|---|---|---|
| A ✅ | Chất khử, vì mỗi nguyên tử Fe nhường 3 electron | Reducing agent, because each Fe atom gives away 3 electrons |
| B | Chất oxi hoá, vì Fe kết hợp với oxygen | Oxidising agent, because Fe combines with oxygen |
| C | Chất xúc tác, vì Fe chỉ làm phản ứng nhanh hơn | Catalyst, because Fe only speeds up the reaction |
| D | Không có vai trò gì, số oxi hoá của Fe không đổi | None, because the oxidation number of Fe does not change |

**Đáp án: A.** Số oxi hoá của Fe tăng từ 0 lên +3, tức là mỗi nguyên tử nhường 3 electron, nên Fe là chất khử. Oxygen nhận electron nên là chất oxi hoá. Phản ứng toả nhiệt, vì vậy túi ấm lên.

*The oxidation number of Fe rises from 0 to +3, so each atom gives away 3 electrons and Fe is the reducing agent. Oxygen gains them and is the oxidising agent. The reaction releases heat, which warms the pack.*

## Chuyện Giáng sinh / Christmas stories

### Câu 16 (c1) – Lịch sử, văn hoá

Tục trang trí cây thông trong nhà dịp Giáng sinh thường được cho là bắt nguồn từ vùng đất nay thuộc nước nào?

*The custom of decorating a fir tree indoors at Christmas is usually traced back to lands that now belong to which country?*

| | Tiếng Việt | English |
|---|---|---|
| A | Hoa Kỳ | The United States |
| B | Nga | Russia |
| C | Tây Ban Nha | Spain |
| D ✅ | Đức | Germany |

**Đáp án: D.** Nhiều ghi chép về cây Giáng sinh trong nhà có từ thế kỉ 16 ở các vùng nói tiếng Đức. Đến thế kỉ 19, tục này lan rộng sang Anh và Hoa Kỳ.

*Many records of indoor Christmas trees date from the 16th century in German-speaking lands. In the 19th century the custom spread widely to Britain and the United States.*

### Câu 17 (c2) – Lịch sử

Giáng sinh năm 1914, binh lính hai bên chiến tuyến ở nhiều nơi tự ngừng bắn, hát thánh ca và tặng quà cho nhau. Chuyện này xảy ra trong cuộc chiến nào?

*At Christmas 1914, soldiers on opposing sides stopped fighting in many places, sang carols and swapped gifts. In which war did this happen?*

| | Tiếng Việt | English |
|---|---|---|
| A | Chiến tranh thế giới thứ hai | The Second World War |
| B ✅ | Chiến tranh thế giới thứ nhất | The First World War |
| C | Chiến tranh Pháp – Phổ | The Franco-Prussian War |
| D | Nội chiến Hoa Kỳ | The American Civil War |

**Đáp án: B.** Chiến tranh thế giới thứ nhất bắt đầu năm 1914. Cuộc ngừng bắn tự phát diễn ra ở nhiều đoạn thuộc Mặt trận phía Tây, chủ yếu giữa lính Anh và lính Đức. Nó không diễn ra trên toàn mặt trận.

*The First World War began in 1914. The unofficial truce took place along many stretches of the Western Front, mostly between British and German troops. It did not cover the whole front.*

### Câu 18 (c3) – Địa lí, thiên văn

Dịp Giáng sinh ở Hà Nội trời mát và ngày ngắn, còn ở Sydney (Úc) lại là mùa hè. Nguyên nhân là gì?

*At Christmas, Hanoi has cool weather and short days, while Sydney, Australia is in summer. Why?*

| | Tiếng Việt | English |
|---|---|---|
| A | Trái Đất ở xa Mặt Trời nhất vào tháng 12 | Earth is farthest from the Sun in December |
| B | Trái Đất quay quanh trục chậm hơn vào mùa đông | Earth spins more slowly in winter |
| C ✅ | Trục Trái Đất nghiêng, tháng 12 bán cầu Bắc ngả ra xa Mặt Trời | Earth’s axis is tilted, and in December the Northern Hemisphere leans away from the Sun |
| D | Mặt Trời toả ít nhiệt hơn vào tháng 12 | The Sun gives off less heat in December |

**Đáp án: C.** Trục Trái Đất nghiêng khoảng 23,5° so với phương vuông góc với mặt phẳng quỹ đạo, nên tháng 12 bán cầu Bắc nhận ít ánh sáng còn bán cầu Nam nhận nhiều. Thực ra Trái Đất ở gần Mặt Trời nhất vào đầu tháng 1.

*Earth’s axis is tilted about 23.5° from the perpendicular to its orbital plane, so in December the north receives less sunlight and the south receives more. Earth is in fact closest to the Sun in early January.*

### Câu 19 (c4) – Địa lí: múi giờ

Hà Nội dùng múi giờ UTC+7, còn London vào mùa đông dùng UTC+0. Khi Hà Nội vừa sang 0 giờ ngày 25/12 thì ở London là mấy giờ?

*Hanoi uses UTC+7 and London uses UTC+0 in winter. When it has just turned midnight at the start of 25 December in Hanoi, what time is it in London?*

| | Tiếng Việt | English |
|---|---|---|
| A ✅ | 17 giờ ngày 24/12 | 5 pm on 24 December |
| B | 7 giờ ngày 25/12 | 7 am on 25 December |
| C | 17 giờ ngày 25/12 | 5 pm on 25 December |
| D | 7 giờ ngày 24/12 | 7 am on 24 December |

**Đáp án: A.** London ở phía tây Hà Nội nên giờ muộn hơn 7 tiếng: 24 − 7 = 17 giờ, và vẫn là ngày 24/12. Đi về phía tây thì lùi giờ, đi về phía đông thì tiến giờ.

*London is west of Hanoi, so its clocks are 7 hours behind: 24 − 7 = 17, which is 5 pm, still on 24 December. Go west and clocks go back; go east and they move forward.*

### Câu 20 (c5) – Tiếng Anh, văn học

Trong truyện A Christmas Carol của Charles Dickens có nhân vật Ebenezer Scrooge. Ngày nay, tiếng Anh gọi ai đó là “a Scrooge” nghĩa là gì?

*Ebenezer Scrooge is a character in Charles Dickens’s A Christmas Carol. What does it mean today to call someone “a Scrooge”?*

| | Tiếng Việt | English |
|---|---|---|
| A | Người hay tặng quà | Someone who loves giving presents |
| B | Người sợ ma | Someone afraid of ghosts |
| C | Người hay thức khuya | Someone who stays up late |
| D ✅ | Người keo kiệt | Someone who is mean with money |

**Đáp án: D.** Trong truyện xuất bản năm 1843, Scrooge giàu nhưng keo kiệt và ghét Giáng sinh, cho đến khi ba hồn ma đến thăm và ông đổi tính. Tên nhân vật trở thành một từ tiếng Anh chỉ người bủn xỉn.

*In the 1843 story, Scrooge is rich, stingy and hates Christmas until the visits of three spirits change him. His name became an English word for a miser.*

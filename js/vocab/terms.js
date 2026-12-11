/* =====================================================================
   STEM Vocabulary Universe — thuật ngữ Toán · Lí · Hoá · Sinh lớp 10
   Mỗi thuật ngữ: tiếng Anh, tiếng Việt, định nghĩa ngắn hai ngữ, ví dụ,
   và (nếu có) mô phỏng liên quan. Định nghĩa do EduStudio biên soạn.
   ===================================================================== */
(function () {
  'use strict';
  // [id, môn, en, vi, định nghĩa EN, định nghĩa VI, ví dụ EN, mô phỏng]
  var R = [
    // ---------- Toán ----------
    ['proposition', 'math', 'proposition', 'mệnh đề', 'A statement that is either true or false, not both.', 'Câu khẳng định hoặc đúng hoặc sai, không thể vừa đúng vừa sai.', '“7 is a prime number” is a true proposition.'],
    ['set', 'math', 'set', 'tập hợp', 'A well-defined collection of objects, called elements.', 'Một nhóm đối tượng xác định, gọi là các phần tử.', 'A = {1, 2, 3} is a set with three elements.'],
    ['subset', 'math', 'subset', 'tập con', 'A is a subset of B if every element of A is also in B.', 'A là tập con của B nếu mọi phần tử của A đều thuộc B.', '{1, 2} is a subset of {1, 2, 3}.'],
    ['union', 'math', 'union', 'hợp (của hai tập hợp)', 'The set of elements that belong to A or B (or both).', 'Tập các phần tử thuộc A hoặc thuộc B.', '{1, 2} ∪ {2, 3} = {1, 2, 3}.'],
    ['intersection', 'math', 'intersection', 'giao (của hai tập hợp)', 'The set of elements that belong to both A and B.', 'Tập các phần tử thuộc cả A và B.', '{1, 2} ∩ {2, 3} = {2}.'],
    ['inequality', 'math', 'inequality', 'bất phương trình / bất đẳng thức', 'A mathematical statement comparing two expressions with <, ≤, > or ≥.', 'Mệnh đề so sánh hai biểu thức bằng dấu <, ≤, >, ≥.', '2x + y ≤ 6 is a linear inequality in two variables.', 'inequality'],
    ['half-plane', 'math', 'half-plane', 'nửa mặt phẳng', 'Either of the two regions a line divides the plane into.', 'Một trong hai miền mà một đường thẳng chia mặt phẳng.', 'The solution set of x + y ≤ 4 is a half-plane.', 'inequality'],
    ['solution', 'math', 'solution', 'nghiệm', 'A value (or point) that makes an equation or inequality true.', 'Giá trị (hoặc điểm) làm phương trình, bất phương trình đúng.', '(1; 2) is a solution of x + y ≤ 4.'],
    ['angle', 'math', 'angle', 'góc', 'The figure formed by two rays with a common endpoint, measured in degrees.', 'Hình tạo bởi hai tia chung gốc, đo bằng độ.', 'A right angle measures 90°.'],
    ['sine', 'math', 'sine', 'sin', 'For an angle α on the unit semicircle, sin α is the y-coordinate of the point.', 'Với góc α trên nửa đường tròn đơn vị, sin α là tung độ của điểm.', 'sin 30° = 1/2.', 'trig-circle'],
    ['cosine', 'math', 'cosine', 'côsin', 'For an angle α on the unit semicircle, cos α is the x-coordinate of the point.', 'Với góc α trên nửa đường tròn đơn vị, cos α là hoành độ của điểm.', 'cos 120° = −1/2.', 'trig-circle'],
    ['tangent', 'math', 'tangent', 'tang', 'tan α = sin α / cos α (defined when cos α ≠ 0).', 'tan α = sin α / cos α (khi cos α ≠ 0).', 'tan 45° = 1.', 'trig-circle'],
    ['unit-circle', 'math', 'unit circle', 'đường tròn đơn vị', 'A circle of radius 1 centred at the origin.', 'Đường tròn tâm O bán kính 1.', 'The point at 90° on the unit circle is (0; 1).', 'trig-circle'],
    ['supplementary', 'math', 'supplementary angles', 'hai góc bù nhau', 'Two angles whose sum is 180°.', 'Hai góc có tổng bằng 180°.', '30° and 150° are supplementary.', 'trig-circle'],
    ['triangle', 'math', 'triangle', 'tam giác', 'A polygon with three sides and three angles.', 'Đa giác có ba cạnh, ba góc.', 'The angles of a triangle add up to 180°.', 'triangle'],
    ['law-of-sines', 'math', 'law of sines', 'định lí sin', 'a / sin A = b / sin B = c / sin C = 2R.', 'a / sin A = b / sin B = c / sin C = 2R.', 'Used to find a side when two angles and one side are known.', 'triangle'],
    ['law-of-cosines', 'math', 'law of cosines', 'định lí côsin', 'a² = b² + c² − 2bc·cos A.', 'a² = b² + c² − 2bc·cos A.', 'Used to find a side from two sides and the included angle.', 'triangle'],
    ['circumradius', 'math', 'circumradius', 'bán kính đường tròn ngoại tiếp', 'The radius R of the circle through all three vertices of a triangle.', 'Bán kính R của đường tròn đi qua ba đỉnh tam giác.', 'R = a / (2 sin A).', 'triangle'],
    ['area', 'math', 'area', 'diện tích', 'The amount of surface a shape covers.', 'Độ lớn phần mặt phẳng mà hình chiếm.', 'Triangle area S = ½·b·c·sin A.', 'triangle'],
    ['elevation', 'math', 'angle of elevation', 'góc nâng', 'The angle between the horizontal and the line of sight to an object above.', 'Góc giữa phương ngang và đường nhìn lên vật ở trên cao.', 'From 20 m away, the top of a tree is seen at 40° elevation.'],
    ['depression', 'math', 'angle of depression', 'góc hạ', 'The angle between the horizontal and the line of sight to an object below.', 'Góc giữa phương ngang và đường nhìn xuống vật ở dưới thấp.', 'From a lighthouse, a boat is seen at 25° depression.'],
    ['shadow', 'math', 'shadow', 'bóng', 'The dark area cast when an object blocks light; its length depends on the sun’s angle.', 'Vùng tối khi vật chắn ánh sáng; độ dài phụ thuộc góc của tia nắng.', 'A higher sun gives a shorter shadow.'],
    ['vector', 'math', 'vector', 'vectơ', 'A quantity with both magnitude and direction, drawn as an arrow.', 'Đại lượng có độ lớn và hướng, biểu diễn bằng mũi tên.', 'u = (3; 4) has length 5.', 'vector-lab'],
    ['magnitude', 'math', 'magnitude', 'độ lớn', 'The length of a vector.', 'Độ dài của vectơ.', '|(3; 4)| = 5.', 'vector-lab'],
    ['dot-product', 'math', 'dot product', 'tích vô hướng', 'u·v = |u||v|cos θ = x₁x₂ + y₁y₂.', 'u·v = |u||v|cos θ = x₁x₂ + y₁y₂.', 'Perpendicular vectors have dot product 0.', 'vector-lab'],
    ['coordinate', 'math', 'coordinate', 'toạ độ', 'A number that gives the position of a point along an axis.', 'Số xác định vị trí của điểm trên một trục.', 'The point (2; −1) has x-coordinate 2.'],
    ['mean', 'math', 'mean', 'số trung bình', 'The sum of the data values divided by how many there are.', 'Tổng các giá trị chia cho số giá trị.', 'The mean of 2, 4, 9 is 5.', 'statistics'],
    ['median', 'math', 'median', 'trung vị', 'The middle value of ordered data (or the average of the two middle values).', 'Giá trị ở giữa dãy đã sắp xếp (hoặc trung bình hai giá trị giữa).', 'The median of 1, 3, 8 is 3.', 'statistics'],
    ['mode', 'math', 'mode', 'mốt', 'The value that appears most often.', 'Giá trị xuất hiện nhiều nhất.', 'The mode of 2, 2, 5 is 2.', 'statistics'],
    ['range', 'math', 'range', 'khoảng biến thiên', 'Largest value minus smallest value.', 'Giá trị lớn nhất trừ giá trị nhỏ nhất.', 'The range of 3, 7, 12 is 9.', 'statistics'],
    ['quartile', 'math', 'quartile', 'tứ phân vị', 'Values that split ordered data into four equal parts (Q1, Q2, Q3).', 'Các giá trị chia dãy đã sắp xếp thành bốn phần bằng nhau (Q1, Q2, Q3).', 'Q2 is the median.', 'statistics'],
    ['variance', 'math', 'variance', 'phương sai', 'The mean of the squared distances from the mean.', 'Trung bình bình phương độ lệch so với số trung bình.', 'Data with variance 0 has all values equal.', 'statistics'],
    ['standard-deviation', 'math', 'standard deviation', 'độ lệch chuẩn', 'The square root of the variance.', 'Căn bậc hai của phương sai.', 'A larger standard deviation means more spread.', 'statistics'],
    ['frequency', 'math', 'frequency', 'tần số', 'How many times a value occurs in the data.', 'Số lần một giá trị xuất hiện trong mẫu.', 'Score 8 has frequency 5.'],
    ['percentage', 'math', 'percentage', 'phần trăm', 'A ratio expressed out of 100.', 'Tỉ số được viết theo phần trăm (trên 100).', '25% of 80 is 20.', 'compound'],
    ['discount', 'math', 'discount', 'giảm giá', 'A reduction from the original price.', 'Phần giảm so với giá ban đầu.', 'A 20% discount on 100 000 VND saves 20 000 VND.'],
    ['interest', 'math', 'interest', 'tiền lãi', 'Money paid for the use of money, usually a percentage per year.', 'Khoản tiền trả cho việc sử dụng tiền, thường tính theo % mỗi năm.', '6% interest on 10 million gives 0.6 million per year.', 'compound'],
    ['compound-interest', 'math', 'compound interest', 'lãi kép', 'Interest calculated on the principal plus previously earned interest: A = P(1 + r)ⁿ.', 'Lãi tính trên cả gốc lẫn lãi đã nhập vào gốc: A = P(1 + r)ⁿ.', '10 million at 6% for 2 years becomes 11.236 million.', 'compound'],
    ['exponent', 'math', 'exponent', 'số mũ', 'The power to which a number is raised.', 'Số chỉ luỹ thừa của một số.', 'In 2⁵, the exponent is 5.'],
    ['square-root', 'math', 'square root', 'căn bậc hai', 'A number that, multiplied by itself, gives the original number.', 'Số mà bình phương lên bằng số đã cho.', '√49 = 7.'],
    ['quadratic', 'math', 'quadratic function', 'hàm số bậc hai', 'A function y = ax² + bx + c with a ≠ 0; its graph is a parabola.', 'Hàm số y = ax² + bx + c với a ≠ 0; đồ thị là parabol.', 'y = x² − 4x + 3.', 'quadratic'],
    ['vertex', 'math', 'vertex', 'đỉnh', 'The turning point of a parabola (also a corner of a polygon).', 'Điểm uốn chiều của parabol (cũng là đỉnh của đa giác).', 'The vertex of y = (x − 2)² + 1 is (2; 1).', 'quadratic'],
    ['rectangle', 'math', 'rectangle', 'hình chữ nhật', 'A quadrilateral with four right angles.', 'Tứ giác có bốn góc vuông.', 'Area = length × width.'],
    // ---------- Vật lí ----------
    ['displacement', 'physics', 'displacement', 'độ dịch chuyển', 'The change in position, with direction.', 'Sự thay đổi vị trí, có hướng.', 'Walking 3 m east then 3 m west gives zero displacement.'],
    ['velocity', 'physics', 'velocity', 'vận tốc', 'Rate of change of displacement; a vector.', 'Tốc độ thay đổi độ dịch chuyển; là đại lượng vectơ.', '5 m/s due north.'],
    ['speed', 'physics', 'speed', 'tốc độ', 'Distance travelled per unit time; not a vector.', 'Quãng đường đi được trong một đơn vị thời gian; không có hướng.', 'A car travels at 60 km/h.'],
    ['acceleration', 'physics', 'acceleration', 'gia tốc', 'Rate of change of velocity.', 'Tốc độ thay đổi của vận tốc.', 'Free-fall acceleration g ≈ 9.8 m/s².'],
    ['free-fall', 'physics', 'free fall', 'rơi tự do', 'Motion under gravity alone, with no air resistance.', 'Chuyển động chỉ dưới tác dụng của trọng lực, bỏ qua lực cản.', 'A stone dropped from a cliff.'],
    ['projectile', 'physics', 'projectile', 'vật bị ném', 'An object launched into the air and moving under gravity.', 'Vật được ném lên không trung và chuyển động dưới tác dụng trọng lực.', 'A ball thrown horizontally follows a parabola.'],
    ['force', 'physics', 'force', 'lực', 'A push or pull that can change an object’s motion; measured in newtons.', 'Tác dụng đẩy hoặc kéo làm thay đổi chuyển động; đơn vị niutơn.', 'Weight is the force of gravity.'],
    ['mass', 'physics', 'mass', 'khối lượng', 'The amount of matter in an object; measured in kilograms.', 'Lượng chất của vật; đơn vị kilôgam.', 'A 2 kg book.'],
    ['weight', 'physics', 'weight', 'trọng lượng', 'The gravitational force on an object: P = mg.', 'Lực hấp dẫn tác dụng lên vật: P = mg.', 'A 1 kg mass weighs about 9.8 N.'],
    ['friction', 'physics', 'friction', 'lực ma sát', 'A force that opposes sliding between surfaces.', 'Lực cản trở sự trượt giữa hai bề mặt.', 'Friction slows a sliding box.'],
    ['momentum', 'physics', 'momentum', 'động lượng', 'Mass times velocity: p = mv.', 'Tích khối lượng và vận tốc: p = mv.', 'Momentum is conserved in collisions.'],
    ['energy', 'physics', 'energy', 'năng lượng', 'The capacity to do work; measured in joules.', 'Khả năng sinh công; đơn vị jun.', 'Kinetic energy = ½mv².'],
    ['work', 'physics', 'work', 'công', 'Force times displacement in the direction of the force.', 'Tích của lực và độ dịch chuyển theo hướng của lực.', 'Lifting 10 N through 2 m does 20 J of work.'],
    ['power', 'physics', 'power', 'công suất', 'Rate of doing work: P = A / t.', 'Công thực hiện trong một đơn vị thời gian: P = A / t.', 'A 60 W bulb uses 60 J each second.'],
    ['torque', 'physics', 'moment of force (torque)', 'mômen lực', 'The turning effect of a force: M = F·d.', 'Tác dụng làm quay của lực: M = F·d.', 'A longer spanner gives more torque.'],
    // ---------- Hoá học ----------
    ['atom', 'chemistry', 'atom', 'nguyên tử', 'The smallest particle of an element, made of a nucleus and electrons.', 'Hạt nhỏ nhất của nguyên tố, gồm hạt nhân và electron.', 'A carbon atom has 6 protons.', 'atom'],
    ['proton', 'chemistry', 'proton', 'proton', 'A positive particle in the nucleus.', 'Hạt mang điện dương trong hạt nhân.', 'The atomic number Z is the number of protons.', 'atom'],
    ['neutron', 'chemistry', 'neutron', 'neutron', 'A neutral particle in the nucleus.', 'Hạt không mang điện trong hạt nhân.', 'Isotopes differ in neutron number.', 'atom'],
    ['electron', 'chemistry', 'electron', 'electron', 'A negative particle moving around the nucleus.', 'Hạt mang điện âm chuyển động quanh hạt nhân.', 'A neutral atom has as many electrons as protons.', 'econfig'],
    ['isotope', 'chemistry', 'isotope', 'đồng vị', 'Atoms of the same element with different numbers of neutrons.', 'Các nguyên tử cùng nguyên tố nhưng khác số neutron.', 'Carbon-12 and carbon-14 are isotopes.'],
    ['orbital', 'chemistry', 'orbital', 'orbital nguyên tử', 'A region around the nucleus where an electron is most likely to be found; holds at most 2 electrons.', 'Vùng quanh hạt nhân có xác suất tìm thấy electron lớn nhất; chứa tối đa 2 electron.', 'A p subshell has 3 orbitals.', 'econfig'],
    ['electron-configuration', 'chemistry', 'electron configuration', 'cấu hình electron', 'The arrangement of electrons in shells and subshells.', 'Sự phân bố electron vào các lớp và phân lớp.', 'Na: 1s² 2s² 2p⁶ 3s¹.', 'econfig'],
    ['periodic-table', 'chemistry', 'periodic table', 'bảng tuần hoàn', 'A table of elements arranged by atomic number in periods and groups.', 'Bảng xếp các nguyên tố theo số hiệu nguyên tử thành chu kì và nhóm.', 'Sodium is in period 3, group IA.', 'econfig'],
    ['electronegativity', 'chemistry', 'electronegativity', 'độ âm điện', 'An atom’s ability to attract shared electrons in a bond.', 'Khả năng hút cặp electron dùng chung của nguyên tử trong liên kết.', 'Fluorine has the highest electronegativity (3.98).', 'bonding'],
    ['ionic-bond', 'chemistry', 'ionic bond', 'liên kết ion', 'A bond formed by electrostatic attraction between oppositely charged ions.', 'Liên kết tạo bởi lực hút tĩnh điện giữa các ion trái dấu.', 'NaCl has ionic bonds.', 'bonding'],
    ['covalent-bond', 'chemistry', 'covalent bond', 'liên kết cộng hoá trị', 'A bond formed by sharing electron pairs.', 'Liên kết tạo bởi các cặp electron dùng chung.', 'H₂O has two O–H covalent bonds.', 'bonding'],
    ['hybridisation', 'chemistry', 'hybridisation', 'lai hoá', 'Mixing of atomic orbitals to form new, equivalent orbitals.', 'Sự tổ hợp các orbital nguyên tử thành các orbital mới tương đương.', 'Carbon in CH₄ is sp³ hybridised.', 'vsepr'],
    ['bond-angle', 'chemistry', 'bond angle', 'góc liên kết', 'The angle between two bonds from the same atom.', 'Góc tạo bởi hai liên kết xuất phát từ cùng một nguyên tử.', 'The H–O–H angle in water is about 104.5°.', 'vsepr'],
    ['mole', 'chemistry', 'mole', 'mol', 'The amount of substance containing 6.022 × 10²³ particles.', 'Lượng chất chứa 6,022 × 10²³ hạt.', '1 mol of water has a mass of 18 g.', 'mole'],
    ['molar-mass', 'chemistry', 'molar mass', 'khối lượng mol', 'The mass of one mole of a substance, in g/mol.', 'Khối lượng của 1 mol chất, đơn vị g/mol.', 'M(NaCl) = 58.5 g/mol.', 'mole'],
    ['concentration', 'chemistry', 'concentration', 'nồng độ', 'The amount of solute per volume of solution.', 'Lượng chất tan trong một thể tích dung dịch.', '0.5 M means 0.5 mol per litre.', 'mole'],
    ['reaction-rate', 'chemistry', 'reaction rate', 'tốc độ phản ứng', 'The change in concentration of a reactant or product per unit time.', 'Độ biến thiên nồng độ chất phản ứng hoặc sản phẩm trong một đơn vị thời gian.', 'Heating usually increases the reaction rate.', 'reaction'],
    ['activation-energy', 'chemistry', 'activation energy', 'năng lượng hoạt hoá', 'The minimum energy colliding particles need to react.', 'Năng lượng tối thiểu các hạt va chạm cần có để phản ứng.', 'Catalysts lower the activation energy.', 'reaction'],
    ['catalyst', 'chemistry', 'catalyst', 'chất xúc tác', 'A substance that speeds up a reaction without being used up.', 'Chất làm tăng tốc độ phản ứng mà không bị tiêu hao.', 'MnO₂ catalyses the decomposition of H₂O₂.', 'reaction'],
    ['acid', 'chemistry', 'acid', 'axit', 'A substance that releases H⁺ ions in water; pH below 7.', 'Chất phân li ra ion H⁺ trong nước; pH nhỏ hơn 7.', 'HCl is a strong acid.', 'ph'],
    ['base', 'chemistry', 'base', 'bazơ', 'A substance that releases OH⁻ ions in water; pH above 7.', 'Chất phân li ra ion OH⁻ trong nước; pH lớn hơn 7.', 'NaOH is a strong base.', 'ph'],
    ['titration', 'chemistry', 'titration', 'chuẩn độ', 'Adding a solution of known concentration to find the concentration of another.', 'Thêm dần dung dịch đã biết nồng độ để xác định nồng độ dung dịch khác.', 'Titrating HCl with NaOH using phenolphthalein.', 'ph'],
    ['oxidation', 'chemistry', 'oxidation', 'sự oxi hoá', 'Loss of electrons (increase in oxidation number).', 'Sự nhường electron (số oxi hoá tăng).', 'Fe → Fe³⁺ + 3e is oxidation.', 'balance'],
    // ---------- Sinh học ----------
    ['cell', 'biology', 'cell', 'tế bào', 'The basic structural and functional unit of living things.', 'Đơn vị cấu trúc và chức năng cơ bản của sự sống.', 'Bacteria are single cells.', 'cell'],
    ['nucleus', 'biology', 'nucleus', 'nhân tế bào', 'The organelle that holds DNA and controls the cell.', 'Bào quan chứa DNA và điều khiển hoạt động tế bào.', 'Red blood cells in mammals lack a nucleus.', 'cell'],
    ['mitochondrion', 'biology', 'mitochondrion', 'ti thể', 'The organelle where cellular respiration makes ATP.', 'Bào quan diễn ra hô hấp tế bào tạo ATP.', 'Muscle cells have many mitochondria.', 'cell'],
    ['chloroplast', 'biology', 'chloroplast', 'lục lạp', 'The organelle where photosynthesis takes place.', 'Bào quan diễn ra quang hợp.', 'Leaf cells are rich in chloroplasts.', 'photosynthesis'],
    ['ribosome', 'biology', 'ribosome', 'ribosome', 'A small structure that builds proteins.', 'Cấu trúc nhỏ tổng hợp protein.', 'Ribosomes read mRNA.', 'cell'],
    ['membrane', 'biology', 'cell membrane', 'màng sinh chất', 'A phospholipid bilayer that controls what enters and leaves the cell.', 'Lớp phospholipid kép kiểm soát chất ra vào tế bào.', 'Oxygen diffuses across the membrane.', 'diffusion'],
    ['diffusion', 'biology', 'diffusion', 'khuếch tán', 'Net movement of particles from high to low concentration.', 'Sự di chuyển thuần của các hạt từ nơi nồng độ cao đến nơi nồng độ thấp.', 'Perfume spreads through a room by diffusion.', 'diffusion'],
    ['osmosis', 'biology', 'osmosis', 'thẩm thấu', 'Diffusion of water across a partially permeable membrane.', 'Sự khuếch tán của nước qua màng bán thấm.', 'Plant cells swell in pure water by osmosis.', 'diffusion'],
    ['enzyme', 'biology', 'enzyme', 'enzyme', 'A protein that speeds up a specific reaction in living things.', 'Protein xúc tác cho một phản ứng xác định trong cơ thể sống.', 'Amylase breaks down starch.', 'enzyme'],
    ['substrate', 'biology', 'substrate', 'cơ chất', 'The molecule an enzyme acts on.', 'Chất chịu tác dụng của enzyme.', 'Starch is the substrate of amylase.', 'enzyme'],
    ['active-site', 'biology', 'active site', 'trung tâm hoạt động', 'The part of an enzyme where the substrate binds.', 'Vùng trên enzyme liên kết với cơ chất.', 'A denatured enzyme loses the shape of its active site.', 'enzyme'],
    ['denature', 'biology', 'denaturation', 'sự biến tính', 'Loss of a protein’s 3D shape, e.g. by heat or extreme pH.', 'Sự mất cấu trúc không gian của protein, do nhiệt hoặc pH.', 'Boiling denatures enzymes.', 'enzyme'],
    ['photosynthesis', 'biology', 'photosynthesis', 'quang hợp', 'Using light energy to make glucose from CO₂ and water, releasing O₂.', 'Dùng năng lượng ánh sáng tạo glucose từ CO₂ và nước, giải phóng O₂.', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.', 'photosynthesis'],
    ['limiting-factor', 'biology', 'limiting factor', 'nhân tố giới hạn', 'The factor in shortest supply, which sets the rate of a process.', 'Nhân tố thiếu nhất, quyết định tốc độ của quá trình.', 'In dim light, light is the limiting factor.', 'photosynthesis'],
    ['respiration', 'biology', 'cellular respiration', 'hô hấp tế bào', 'Breaking down glucose to release energy as ATP.', 'Phân giải glucose để giải phóng năng lượng dưới dạng ATP.', 'Takes place mainly in mitochondria.'],
    ['chromosome', 'biology', 'chromosome', 'nhiễm sắc thể', 'A thread of DNA and protein carrying genes.', 'Cấu trúc gồm DNA và protein mang gene.', 'Humans have 46 chromosomes (2n = 46).', 'mitosis'],
    ['chromatid', 'biology', 'chromatid', 'crômatit', 'One of the two identical copies of a duplicated chromosome.', 'Một trong hai bản sao giống nhau của NST kép.', 'Sister chromatids separate in anaphase.', 'mitosis'],
    ['centromere', 'biology', 'centromere', 'tâm động', 'The point where sister chromatids are joined.', 'Vị trí hai crômatit chị em dính nhau.', 'Spindle fibres attach near the centromere.', 'mitosis'],
    ['mitosis', 'biology', 'mitosis', 'nguyên phân', 'Cell division producing two identical diploid cells.', 'Phân bào tạo hai tế bào con lưỡng bội giống hệt mẹ.', 'Skin cells divide by mitosis.', 'mitosis'],
    ['meiosis', 'biology', 'meiosis', 'giảm phân', 'Cell division producing four haploid gametes.', 'Phân bào tạo bốn giao tử đơn bội.', 'Meiosis takes place in sex organs.', 'meiosis'],
    ['diploid', 'biology', 'diploid', 'lưỡng bội', 'Having two sets of chromosomes (2n).', 'Có hai bộ nhiễm sắc thể (2n).', 'Body cells are diploid.', 'mitosis'],
    ['haploid', 'biology', 'haploid', 'đơn bội', 'Having one set of chromosomes (n).', 'Có một bộ nhiễm sắc thể (n).', 'Gametes are haploid.', 'meiosis'],
    ['gamete', 'biology', 'gamete', 'giao tử', 'A sex cell (egg or sperm).', 'Tế bào sinh dục (trứng hoặc tinh trùng).', 'Two gametes fuse at fertilisation.', 'meiosis'],
    ['generation-time', 'biology', 'generation time', 'thời gian thế hệ', 'The time for a bacterial population to double.', 'Thời gian để quần thể vi khuẩn tăng gấp đôi.', 'E. coli: about 20 minutes.', 'growth'],
    ['batch-culture', 'biology', 'batch culture', 'nuôi cấy không liên tục', 'Growing microbes in a closed vessel with no fresh nutrients.', 'Nuôi vi sinh vật trong bình kín, không bổ sung dinh dưỡng.', 'Shows lag, log, stationary and death phases.', 'growth'],
    ['genotype', 'biology', 'genotype', 'kiểu gene', 'The genetic make-up of an organism.', 'Tổ hợp gene của sinh vật.', 'Aa is a heterozygous genotype.', 'genetics'],
    ['phenotype', 'biology', 'phenotype', 'kiểu hình', 'The observable traits of an organism.', 'Các tính trạng biểu hiện ra bên ngoài.', 'Purple flowers are a phenotype.', 'genetics']
  ];
  var LIST = R.map(function (r) { return { id: r[0], subject: r[1], en: r[2], vi: r[3], def: { en: r[4], vi: r[5] }, ex: r[6], sim: r[7] || null }; });
  // khớp chữ tiếng Anh (cụm dài trước; chỉ khớp nguyên từ)
  var KEYS = LIST.map(function (t) { return { t: t, w: t.en.replace(/\s*\(.*\)$/, '').toLowerCase() }; }).sort(function (a, b) { return b.w.length - a.w.length; });
  var RE = new RegExp('\\b(' + KEYS.map(function (k) { return k.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'); }).join('|') + ')(s|es)?\\b', 'gi');
  function byWord(w) { w = w.toLowerCase().replace(/\s+/g, ' '); for (var i = 0; i < KEYS.length; i++) if (KEYS[i].w === w) return KEYS[i].t; return null; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function annotate(text) {
    return text.replace(RE, function (m, w) { var t = byWord(w); return t ? '<a class="gl" href="tu-vung.html#' + t.id + '" title="' + esc(t.vi) + '">' + m + '</a>' : m; });
  }
  function findIn(text) { var seen = {}, out = []; String(text).replace(/\\\([\s\S]*?\\\)/g, ' ').replace(RE, function (m, w) { var t = byWord(w); if (t && !seen[t.id]) { seen[t.id] = 1; out.push(t); } return m; }); return out; }
  window.VocabTerms = { list: LIST, annotate: annotate, findIn: findIn, get: function (id) { return LIST.filter(function (t) { return t.id === id; })[0] || null; } };
})();

const roadmap = [
  { day:'第 1 天', title:'指针', detail:'地址、解引用与修改变量', modules:[0] },
  { day:'第 2 天', title:'数组与字符串', detail:'连续内存、下标和 \0', modules:[1] },
  { day:'第 3 天', title:'结构体与枚举', detail:'组织数据与表达状态', modules:[2] },
  { day:'第 4 天', title:'位运算与宏', detail:'掩码、移位和预处理', modules:[3, 5] },
  { day:'第 5 天', title:'内存与文件', detail:'申请、检查、释放与持久化', modules:[4, 8] },
  { day:'第 6 天', title:'回调、数据结构与调试', detail:'函数指针、链表、栈、队列和定位错误', modules:[6, 7, 9] },
  { day:'第 7 天', title:'综合项目实战', detail:'完成学生成绩管理小项目', modules:[] }
];

const basics = [
  {title:'变量与类型',explanation:'变量是有类型的存储位置；类型决定它如何被解释。',example:'int age = 18;\ndouble price = 9.9;',mistake:'不要把 double 当作 int 输出。',practice:'声明一个 int count 并赋值为 0。',answer:'int count = 0;'},
  {title:'输入与输出',explanation:'printf 输出数据，scanf 把输入写入变量。',example:'int n;\nscanf("%d", &n);\nprintf("%d\\n", n);',mistake:'scanf 需要变量地址。',practice:'读入一个整数并输出两倍。',answer:'int n;\nscanf("%d", &n);\nprintf("%d\\n", n * 2);'},
  {title:'表达式与运算符',explanation:'表达式计算出值；= 是赋值，== 才是比较。',example:'int total = 3 + 4 * 2; // 11',mistake:'条件判断中误写 =。',practice:'写出判断 n 是否等于 10 的条件。',answer:'n == 10'},
  {title:'分支',explanation:'if 根据条件选择执行路径。',example:'if (score >= 60) puts("pass");\nelse puts("retry");',mistake:'条件后不要多写分号。',practice:'n 为偶数时输出 even。',answer:'if (n % 2 == 0) puts("even");'},
  {title:'循环',explanation:'循环重复执行，先明确初始化、条件和更新。',example:'for (int i = 0; i < 3; i++)\n  printf("%d\\n", i);',mistake:'忘记更新变量会造成死循环。',practice:'计算 1 到 n 的和。',answer:'int sum = 0;\nfor (int i = 1; i <= n; i++) sum += i;'},
  {title:'函数',explanation:'函数把可复用的操作命名，并用参数接收输入。',example:'int add(int a, int b) {\n  return a + b;\n}',mistake:'非 void 函数要返回对应类型的值。',practice:'写 square，返回整数平方。',answer:'int square(int n) {\n  return n * n;\n}'},
  {title:'作用域',explanation:'局部变量只在自己的代码块中有效。',example:'int f(void) {\n  int x = 1;\n  return x;\n}',mistake:'不要返回局部变量的地址。',practice:'说明循环中的 i 能否在循环外使用。',answer:'不能。i 在 for 的代码块结束后离开作用域。'},
  {title:'编译与调试',explanation:'编译器把源代码转换为程序；警告常常提示真实错误。',example:'gcc -Wall -Wextra main.c -o main',mistake:'不要忽略 warning。',practice:'写出开启常用警告的编译命令。',answer:'gcc -Wall -Wextra main.c -o main'}
];

const courses = [
  { short:'指针', title:'内存与指针', goal:'把“变量有地址”变成可推演的直觉。',
    concepts:['变量保存值，地址标识这个值放在哪里。','&x 取得 x 的地址；*p 沿地址读写 x。','解引用前，指针必须指向有效对象。'],
    explanation:'指针不是神秘的第二种变量。它只是专门用来保存地址的变量。先记住：p 是地址，*p 是那个地址上的值；修改 *p，就是修改原变量。',
    walkthrough:['score 先在内存里得到一个位置并存入 42。','&score 取得这个位置，ptr 把它保存起来。','*ptr 回到同一个位置读值，因此 printf 输出 42。'],
    code:'int score = 42;\nint *ptr = &score;\n*ptr = 50;       // 改的是 score\nprintf("%d\\n", score); // 50',
    mistake:'int *p; *p = 3; 中的 p 没有地址，不能解引用。',
    practice:[
      {title:'读代码：找出最终值',task:'说明 n 和 *p 最后各是多少。\nint n = 7; int *p = &n; *p += 5;',hint:'p 指向 n；把 *p 当作 n 的另一个名字。',answer:'n 和 *p 都是 12。\n*p += 5 等价于 n += 5。',review:'指针不会复制值，它让你访问同一个对象。'},
      {title:'动手写：交换两个整数',task:'实现 void swap(int *a, int *b)，交换两个整数。',hint:'先把 *a 暂存，再依次赋值。',answer:'void swap(int *a, int *b) {\n  int temp = *a;\n  *a = *b;\n  *b = temp;\n}',review:'传入 &x 和 &y；函数里才能改到调用者的变量。'}],
    review:['能区分 p、&x 和 *p。','能解释指针为什么能修改原变量。','知道未初始化指针不能解引用。'] },
  { short:'数组', title:'数组与字符串', goal:'理解数组连续存放，以及字符串为何要有终止符。',
    concepts:['数组元素在内存中连续排列，a[i] 等价于 *(a + i)。','数组传给函数通常变成首元素地址，长度需要另传。','C 字符串必须以 \0 结束，strlen 不计算它。'],
    explanation:'数组是一排类型相同的格子。下标从 0 开始，因为 a[0] 就是第一格。字符串本质上也是 char 数组，只是最后多放了一个 \0 来告诉函数“到这里结束”。',
    walkthrough:['a 指向第一个 int，也就是 a[0]。','p + 1 按 int 的大小移动到第二个元素。','*(p + 1) 读取第二个元素，所以输出 20。'],
    code:'int a[] = {10, 20, 30};\nint *p = a;\nprintf("%d\\n", *(p + 1)); // 20\nchar name[] = "C Path"; // 最后自动有 \\0',
    mistake:'在函数参数 int a[] 内使用 sizeof(a) 得到的是指针大小，不是数组长度。',
    practice:[
      {title:'读代码：字符串长度',task:'char word[] = "cat"; 数组里有几个 char？',hint:'除了 c、a、t，还要数终止符。',answer:'有 4 个：c、a、t、\\0。strlen(word) 的结果才是 3。',review:'数组容量和字符串可见字符数不是同一个概念。'},
      {title:'动手写：计算长度',task:'实现 size_t my_strlen(const char *s)，不调用 strlen。',hint:'从下标 0 开始，遇到 \\0 停止。',answer:'size_t my_strlen(const char *s) {\n  size_t n = 0;\n  while (s[n] != \'\\0\') n++;\n  return n;\n}',review:'参数是地址；函数不知道原数组容量，只能找终止符。'}],
    review:['能解释 a[i] 与 *(a + i)。','知道字符串结尾为何是 \0。','知道数组传参时长度要单独传。'] },
  { short:'结构体', title:'结构体与枚举', goal:'用一个名字表达相关数据，用有限名称表达状态。',
    concepts:['struct 把不同类型的数据组合成一个对象。','. 访问对象成员，-> 访问结构体指针成员。','enum 为有限状态取名字，适合状态和选项。'],
    explanation:'一个学生不仅有分数，还有名字和年龄。结构体把它们绑在一起，减少平行数组造成的混乱。枚举让数字状态有名字，读代码时不必猜 0、1、2 分别代表什么。',
    walkthrough:['Student s 创建一个完整学生对象。','s.score 用 . 访问对象中的 score 成员。','Student *p = &s 后，p->score 等价于 (*p).score。'],
    code:'typedef struct {\n  char name[20];\n  int score;\n} Student;\nStudent s = {"Lin", 95};\nprintf("%d\\n", s.score);',
    mistake:'不要返回局部结构体成员的地址；函数结束后该对象已经失效。',
    practice:[
      {title:'读代码：成员访问',task:'Student *p = &s; 访问分数应写什么？',hint:'p 是指针，不是结构体对象。',answer:'写 p->score，也可以写 (*p).score。',review:'-> 只是对“指针指向的结构体”使用 . 的简写。'},
      {title:'动手写：打印图书',task:'定义 Book，含 title 和 price；实现 print_book。',hint:'先定义 typedef struct，再让函数接收 const Book *。',answer:'typedef struct { char title[40]; double price; } Book;\nvoid print_book(const Book *b) {\n  printf("%s: %.2f\\n", b->title, b->price);\n}',review:'只读取时用 const 指针，表达函数不会修改图书。'}],
    review:['能区分 . 与 ->。','能说出结构体适合组织哪些数据。','会用 enum 为状态取名字。'] },
  { short:'位运算', title:'位运算', goal:'用掩码管理一组紧凑的开关。',
    concepts:['& 保留共同为 1 的位；| 把目标位置为 1。','^ 翻转或比较差异；<< 生成位置掩码。','优先使用 unsigned 和 1u，避免有符号移位困惑。'],
    explanation:'位运算关心的是二进制中的每一位。把 flags 想成一排开关：第 0 位控制阅读权限，第 1 位控制写入权限。掩码是只把某一盏灯对准的手电筒。',
    walkthrough:['1u << 2 得到只有第 2 位为 1 的掩码。','flags |= mask 保留其他位，并把第 2 位设为 1。','flags & mask 非 0，说明第 2 位已经开启。'],
    code:'unsigned flags = 0;\nunsigned mask = 1u << 2;\nflags |= mask;\nif (flags & mask) puts("enabled");',
    mistake:'&& 和 || 的结果是 0 或 1；& 和 | 是逐位计算，不能混用。',
    practice:[
      {title:'读代码：设置一位',task:'flags 初始为 0，执行 flags |= 1u << 3 后是什么？',hint:'第 3 位的值是 8。',answer:'flags 是 8，二进制为 00001000。',review:'位编号从 0 开始，1u << n 是第 n 位。'},
      {title:'动手写：检查权限',task:'实现 int has(unsigned flags, unsigned mask)。',hint:'只需判断按位与是否为 0。',answer:'int has(unsigned flags, unsigned mask) {\n  return (flags & mask) != 0;\n}',review:'检查不改变 flags；设置才使用 |。'}],
    review:['知道 | 用于设置位。','知道 & 用于检查位。','知道为何使用 1u << n。'] },
  { short:'内存', title:'动态内存管理', goal:'理解生命周期，并让每次申请都有对应释放。',
    concepts:['自动变量离开作用域后失效；堆内存要手动释放。','malloc 失败返回 NULL，使用前必须检查。','成功申请一次，最终恰好 free 一次。'],
    explanation:'当数组大小运行时才知道，普通数组不够灵活，这时可以向堆申请内存。代价是你负责回收。把 malloc 当作借东西：先确认借到了，最后一定归还。',
    walkthrough:['malloc 为 5 个 int 申请连续空间。','返回 NULL 表示没有申请成功，不能写 nums[0]。','free(nums) 归还空间；之后 nums 不再可用。'],
    code:'int *nums = malloc(5 * sizeof *nums);\nif (nums == NULL) return 1;\nnums[0] = 42;\nfree(nums);\nnums = NULL;',
    mistake:'free 后继续访问是悬空指针；忘记 free 是内存泄漏。',
    practice:[
      {title:'读代码：分配大小',task:'malloc(5 * sizeof *nums) 申请了什么？',hint:'*nums 的类型是 int。',answer:'申请了可放 5 个 int 的字节数。写 sizeof *nums 比写 sizeof(int) 更不易在类型改变时出错。',review:'不要假定 int 固定占几个字节。'},
      {title:'动手写：创建数组',task:'写 create_numbers，申请 n 个 int；失败时返回 NULL。',hint:'先 malloc，再检查结果。',answer:'int *create_numbers(size_t n) {\n  int *nums = malloc(n * sizeof *nums);\n  return nums;\n}',review:'调用者收到非 NULL 后负责 free；n 的有效范围可由调用处约束。'}],
    review:['知道 malloc 失败返回 NULL。','知道 free 后不能继续使用原地址。','能让申请和释放配对。'] },
  { short:'宏', title:'宏与预处理', goal:'理解文本替换的便利与副作用。',
    concepts:['#define 在编译前做文本替换，不检查类型。','宏参数和整体表达式通常都要加括号。','条件编译适合头文件保护和调试开关。'],
    explanation:'宏不是函数。预处理器只是把文字替换掉，再交给编译器。它很快，但不知道类型，也不会自动避免 i++ 被计算两次，因此要特别谨慎。',
    walkthrough:['SQUARE(2 + 1) 先被替换成 ((2 + 1) * (2 + 1))。','两边括号让加法先完成，再相乘。','若传 i++，替换后会出现两次 i++，这就是副作用。'],
    code:'#define SQUARE(x) ((x) * (x))\n#define DEBUG 1\n#if DEBUG\n  printf("debug\\n");\n#endif',
    mistake:'SQUARE(i++) 会让 i 增加两次；要单次求值时更适合 inline 函数。',
    practice:[
      {title:'读代码：括号的作用',task:'为什么 #define S(x) x*x 不安全？',hint:'把 x 换成 2 + 1。',answer:'S(2 + 1) 变成 2 + 1 * 2 + 1，结果是 5；正确宏必须写 ((x) * (x))。',review:'宏的风险来自纯文本替换。'},
      {title:'动手写：最大值宏',task:'写 MAX(a, b) 宏，并说明限制。',hint:'比较和整个表达式都加括号。',answer:'#define MAX(a, b) ((a) > (b) ? (a) : (b))\n// 不要传 i++，因为某个参数可能被求值两次。',review:'括号解决优先级，不解决重复求值。'}],
    review:['知道宏在编译前展开。','知道宏参数要加括号。','知道副作用参数不适合传给宏。'] },
  { short:'回调', title:'函数指针', goal:'把一个函数当作参数传给另一个函数。',
    concepts:['函数指针保存函数入口地址，签名必须匹配。','回调让调用者决定“做什么”，框架决定“何时做”。','qsort 比较函数返回负、零、正，不是布尔值。'],
    explanation:'数据可以作为参数传递，函数也可以。函数指针就像把“处理方法”的地址交给另一个函数。这样 apply 不必知道加法还是乘法，只负责调用你传来的操作。',
    walkthrough:['add 的类型是接收两个 int、返回 int 的函数。','op 保存 add 的入口地址。','op(2, 3) 实际调用 add(2, 3)。'],
    code:'int add(int a, int b) { return a + b; }\nint (*op)(int, int) = add;\nprintf("%d\\n", op(2, 3));',
    mistake:'qsort 比较函数不能写 return a > b；它必须能表达小于、等于和大于。',
    practice:[
      {title:'读代码：读懂类型',task:'int (*f)(int) 中，f 表示什么？',hint:'括号让 *f 先结合。',answer:'f 是指向函数的指针，该函数接收一个 int 并返回 int。',review:'没有括号的 int *f(int) 则是“返回 int 指针的函数”。'},
      {title:'动手写：通用计算',task:'实现 apply(int a, int b, int (*op)(int, int))。',hint:'像调用普通函数一样调用 op。',answer:'int apply(int a, int b, int (*op)(int, int)) {\n  return op(a, b);\n}',review:'调用前确保传入函数的参数和返回类型匹配。'}],
    review:['能读懂基本函数指针声明。','能把函数传给 apply。','知道回调把算法与动作分开。'] },
  { short:'数据结构', title:'常用数据结构', goal:'按操作方式选择链表、栈和队列。',
    concepts:['链表便于已知位置插删，但不能快速按下标访问。','栈是后进先出，队列是先进先出。','每个动态节点最终都必须释放。'],
    explanation:'数据结构是在组织数据时做的取舍。链表像一串纸条，每张知道下一张在哪里；栈像一叠盘子；队列像排队。先问自己最常做什么操作，再选择结构。',
    walkthrough:['Node 有一个 value 和指向下一个节点的 next。','头插时，新节点 next 先指向旧 head。','再让 head 指向新节点，链表入口就更新了。'],
    code:'typedef struct Node {\n  int value;\n  struct Node *next;\n} Node;\n// node->next = head;\n// head = node;',
    mistake:'删除节点后不能再读它的 next；要先保存需要的信息，再 free。',
    practice:[
      {title:'读代码：头插顺序',task:'为什么要先 node->next = head，再 head = node？',hint:'新节点需要先记住原来的链表。',answer:'先接上旧链表才不会丢失入口；然后更新 head，让新节点成为第一项。',review:'指针更新顺序决定链表是否仍可访问。'},
      {title:'动手写：释放链表',task:'实现 destroy(Node *head)，释放全部节点。',hint:'释放当前节点前先保存 next。',answer:'void destroy(Node *head) {\n  while (head != NULL) {\n    Node *next = head->next;\n    free(head);\n    head = next;\n  }\n}',review:'free 后不读取 head；下一个地址要在 free 前保存。'}],
    review:['能说明链表、栈、队列的访问顺序。','能写出头插的两步。','能安全遍历并释放链表。'] },
  { short:'文件', title:'文件操作', goal:'把程序数据安全地读入文件或写入文件。',
    concepts:['fopen 返回 FILE *；失败时返回 NULL。','读写完成后必须 fclose。','文本模式常用 fprintf、fscanf、fgets。'],
    explanation:'文件让程序结束后数据仍然保留。把 fopen 看成打开一本笔记：打开失败不能继续读写，用完必须合上。',
    walkthrough:['fopen 以写入模式打开 scores.txt。','先检查 file 是否为 NULL。','fprintf 写入文本，fclose 刷新并关闭文件。'],
    code:'FILE *file = fopen("scores.txt", "w");\nif (file == NULL) return 1;\nfprintf(file, "%s %d\\n", "Lin", 95);\nfclose(file);',
    mistake:'不要在 fopen 失败后直接 fprintf，也不要忘记 fclose。',
    practice:[{title:'读代码：打开模式',task:'"a" 模式的用途是什么？',hint:'想想 append 的含义。',answer:'以追加方式写入，内容会加在原文件末尾。',review:'选择模式前先明确是读取、覆盖还是追加。'},{title:'动手写：安全打开',task:'写一个只读打开文件的检查骨架。',hint:'fopen 后立刻检查 NULL。',answer:'FILE *file = fopen("data.txt", "r");\nif (file == NULL) {\n  perror("data.txt");\n  return 1;\n}',review:'perror 能输出系统给出的失败原因。'}],
    review:['知道 FILE * 的作用。','能检查 fopen 失败。','能让 fopen 与 fclose 配对。'] },
  { short:'调试', title:'调试与最佳实践', goal:'用编译器警告和小步骤定位程序错误。',
    concepts:['先开启 -Wall -Wextra，再处理每条警告。','断点用于观察变量在某一行的状态。','未初始化变量、越界和 use-after-free 都可能造成未定义行为。'],
    explanation:'调试不是猜。先让编译器告诉你可疑处，再用最小输入复现，逐行检查变量值和边界条件。',
    walkthrough:['用 -Wall -Wextra 编译得到警告。','把问题缩小到最短可复现代码。','在改变状态前后观察变量和数组下标。'],
    code:'gcc -Wall -Wextra main.c -o main\n// 再用小输入运行，逐步检查输出',
    mistake:'不要因为程序“能运行”就忽略 warning；很多错误只是在某些输入下才出现。',
    practice:[{title:'读代码：数组边界',task:'int a[3]; a[3] = 1; 的问题是什么？',hint:'合法下标从哪里到哪里？',answer:'越界。合法下标是 0、1、2；a[3] 是未定义行为。',review:'数组长度为 n 时最大下标是 n - 1。'},{title:'动手写：开启警告',task:'写出 gcc 的常用警告编译命令。',hint:'使用 -Wall 和 -Wextra。',answer:'gcc -Wall -Wextra main.c -o main',review:'把警告当成待修复的问题，而不是噪音。'}],
    review:['会开启常用编译警告。','知道如何缩小复现范围。','能识别常见越界和未初始化问题。'] }
];

const codeChecks = [
  { title:'指针：修正函数签名', prompt:'写出能修改调用者整数的 increment 函数签名，并在函数中加 1。', hint:'参数必须接收地址。', answer:'void increment(int *n) {\n  *n += 1;\n}', review:'调用时使用 increment(&value)。' },
  { title:'字符串：反转前的边界', prompt:'反转字符串时，最后一个可见字符的下标如何得到？', hint:'strlen 不包含 \\0。', answer:'size_t last = strlen(s);\nif (last > 0) last--;\n// last 现在是最后一个可见字符的下标', review:'空字符串要先检查，避免 last 下溢。' },
  { title:'结构体：选择访问符', prompt:'Book *book 已存在，写出读取 price 的表达式。', hint:'book 是指针。', answer:'book->price', review:'等价形式是 (*book).price。' },
  { title:'位运算：关闭权限', prompt:'给出清除第 n 位的表达式。', hint:'目标位需要与 0，其余位保持为 1。', answer:'flags &= ~(1u << n);', review:'~ 先把掩码反转，再用 & 清除目标位。' },
  { title:'动态内存：检查结果', prompt:'malloc 后首先应该写什么判断？', hint:'失败时返回空指针。', answer:'if (items == NULL) {\n  return NULL;\n}', review:'检查必须在第一次解引用前。' },
  { title:'宏：避免优先级错误', prompt:'补全安全的平方宏。', hint:'参数和整体表达式都要加括号。', answer:'#define SQUARE(x) ((x) * (x))', review:'仍不要传 i++ 这种有副作用的表达式。' },
  { title:'函数指针：调用回调', prompt:'op 是 int (*op)(int, int)，调用它计算 a 和 b。', hint:'像调用函数一样使用 op。', answer:'int result = op(a, b);', review:'函数指针调用时不需要写 *op。' },
  { title:'链表：安全释放', prompt:'释放当前节点前必须先保存什么？', hint:'free 后不能再读取节点。', answer:'Node *next = head->next;\nfree(head);\nhead = next;', review:'每次循环只释放一个节点。' }
];

const challenges = [
  { title:'综合 1：成绩统计', task:'用结构体保存 3 名学生，使用数组遍历并打印最高分。', hint:'先定义 Student，再写一个接收数组和长度的函数。', answer:'int best_score(const Student list[], size_t n) {\n  int best = list[0].score;\n  for (size_t i = 1; i < n; i++)\n    if (list[i].score > best) best = list[i].score;\n  return best;\n}' },
  { title:'综合 2：动态整数表', task:'申请 n 个 int，读入数据后计算平均值并释放。', hint:'申请、检查、使用、释放按这个顺序写。', answer:'int *nums = malloc(n * sizeof *nums);\nif (nums == NULL) return 1;\n/* 读取并求和 */\nfree(nums);' },
  { title:'综合 3：命令表', task:'用函数指针把 add 和 multiply 放进一个简单命令表。', hint:'每个函数的参数和返回值必须一致。', answer:'typedef int (*Operation)(int, int);\nOperation ops[] = { add, multiply };\nint result = ops[0](2, 3);' },
  { title:'综合 4：学生成绩管理', task:'读取学生姓名和分数，保存到结构体数组，计算最高分并写入文件。', hint:'拆成 read_student、best_score、save_report 三个函数。', answer:'typedef struct { char name[20]; int score; } Student;\n// 先填充 Student 数组，再遍历求最高分，最后用 fprintf 写入报告。' }
];

const saved = JSON.parse(localStorage.getItem('c-path-progress') || '{}');
saved.practices = saved.practices || {};
let activeCourse = 0;

function saveProgress() {
  localStorage.setItem('c-path-progress', JSON.stringify(saved));
}

function completedModules() {
  return courses.filter((course, courseIndex) => course.practice.every((_, practiceIndex) => saved.practices[`${courseIndex}-${practiceIndex}`])).length;
}

function renderRoadmap() {
  const completed = completedModules();
  document.querySelector('#roadmap').innerHTML = roadmap.map((item, index) => {
    const isComplete = item.modules.length > 0 && item.modules.every(module => courses[module].practice.every((_, practiceIndex) => saved.practices[`${module}-${practiceIndex}`]));
    const status = isComplete ? '已完成' : index === 0 ? '从这里开始' : '待学习';
    return `<article class="roadmap-card ${isComplete ? 'complete' : ''} ${index === 0 && !isComplete ? 'current' : ''}"><span class="week">${item.day}</span><h3>${item.title}</h3><p>${item.detail}</p><span class="roadmap-status">${status}</span></article>`;
  }).join('');
  document.querySelector('#weeklyDone').textContent = completed;
  document.querySelector('#weeklyPercent').textContent = `${Math.round(completed / courses.length * 100)}%`;
  document.querySelector('#weeklyBar').style.width = `${Math.round(completed / courses.length * 100)}%`;
}

function renderBasics() {
  const tabs = basics.map((item, index) => `<button class="module-tab ${index === 0 ? 'selected' : ''}" data-basic="${index}"><strong>${item.title}</strong></button>`).join('');
  document.querySelector('#basicTabs').innerHTML = tabs;
  const show = index => {
    const item = basics[index];
    document.querySelector('#basicLesson').innerHTML = `<article class="module-card basic-card"><div class="module-header"><div><p class="section-kicker">基础 ${index + 1}</p><h3>${item.title}</h3><p>${item.explanation}</p></div></div><div class="module-columns"><div><h4>最小示例</h4><pre class="lesson-code"><code>${item.example}</code></pre><div class="warning"><strong>常见错误</strong><p>${item.mistake}</p></div></div><div><h4>马上练习</h4><p class="basic-practice">${item.practice}</p><button class="reveal-button" data-reveal="basic-answer">查看参考答案</button><pre id="basic-answer" class="practice-answer hidden"><code>${item.answer}</code></pre></div></div></article>`;
    document.querySelectorAll('[data-basic]').forEach(tab => tab.classList.toggle('selected', Number(tab.dataset.basic) === index));
  };
  document.querySelectorAll('[data-basic]').forEach(tab => tab.addEventListener('click', () => show(Number(tab.dataset.basic))));
  show(0);
}

function renderCourse() {
  document.querySelector('#moduleTabs').innerHTML = courses.map((course, index) => `<button class="module-tab ${index === activeCourse ? 'selected' : ''}" data-module="${index}">模块 ${index + 1}<strong>${course.short}</strong></button>`).join('');
  const course = courses[activeCourse];
  document.querySelector('#moduleLesson').innerHTML = `<article class="module-card"><div class="module-header"><div><p class="section-kicker">模块 ${activeCourse + 1} · ${course.short}</p><h3>${course.title}</h3><p>${course.goal}</p></div><span class="study-time">建议 45-60 分钟</span></div><section class="module-explanation"><h4>先这样理解</h4><p>${course.explanation}</p></section><div class="module-columns"><div><h4>关键概念</h4><ol>${course.concepts.map(item => `<li>${item}</li>`).join('')}</ol><div class="warning"><strong>常见误区</strong><p>${course.mistake}</p></div></div><div><h4>带注释示例</h4><pre class="lesson-code"><code>${course.code}</code></pre><h4 class="walkthrough-title">一步步推演</h4><ol class="walkthrough-list">${course.walkthrough.map(item => `<li>${item}</li>`).join('')}</ol></div></div><section class="module-practice"><h4>循序练习</h4><div class="module-practice-grid">${course.practice.map((item, index) => `<article class="practice-item"><span>练习 ${index + 1} · ${item.title}</span><p>${item.task}</p><button class="reveal-button" data-reveal="hint-${activeCourse}-${index}">查看提示</button><p id="hint-${activeCourse}-${index}" class="practice-detail hidden">${item.hint}</p><button class="reveal-button" data-reveal="answer-${activeCourse}-${index}">查看参考答案</button><pre id="answer-${activeCourse}-${index}" class="practice-answer hidden"><code>${item.answer}</code></pre><p class="practice-review"><strong>复盘：</strong>${item.review}</p><label class="practice-complete"><input type="checkbox" data-practice="${activeCourse}-${index}" ${saved.practices[`${activeCourse}-${index}`] ? 'checked' : ''} /> 我已独立完成或推演</label></article>`).join('')}</div></section><section class="review-list"><h4>学完回顾</h4><ul>${course.review.map(item => `<li>${item}</li>`).join('')}</ul></section></article>`;
  document.querySelectorAll('.module-tab').forEach(tab => tab.addEventListener('click', () => {
    activeCourse = Number(tab.dataset.module);
    renderCourse();
  }));
  document.querySelectorAll('[data-practice]').forEach(input => input.addEventListener('change', () => {
    saved.practices[input.dataset.practice] = input.checked;
    saveProgress();
    renderRoadmap();
  }));
}

function renderChallenges() {
  document.querySelector('#challengeList').innerHTML = challenges.map((challenge, index) => `<article class="challenge-card"><span>${String(index + 1).padStart(2, '0')}</span><h3>${challenge.title}</h3><p>${challenge.task}</p><button class="reveal-button" data-reveal="challenge-hint-${index}">查看提示</button><p id="challenge-hint-${index}" class="challenge-hint hidden">${challenge.hint}</p><button class="reveal-button" data-reveal="challenge-answer-${index}">查看参考答案</button><pre id="challenge-answer-${index}" class="practice-answer hidden"><code>${challenge.answer}</code></pre></article>`).join('');
}

function renderCodeChecks() {
  document.querySelector('#quizList').innerHTML = codeChecks.map((item, index) => `<article class="quiz-card code-self-check"><span class="quiz-index">${String(index + 1).padStart(2, '0')}</span><h3>${item.title}</h3><p>${item.prompt}</p><button class="reveal-button" data-reveal="check-hint-${index}">查看提示</button><p id="check-hint-${index}" class="practice-detail hidden">${item.hint}</p><button class="reveal-button" data-reveal="check-answer-${index}">查看参考答案</button><pre id="check-answer-${index}" class="practice-answer hidden"><code>${item.answer}</code></pre><p class="practice-review"><strong>复盘：</strong>${item.review}</p></article>`).join('');
  document.querySelector('#quizScore').textContent = `${codeChecks.length} 个代码自测`;
}

const legacyChapters = [
  ['ch01', '环境搭建与第一个程序'], ['ch02', '变量与数据类型'], ['ch03', '运算符与表达式'], ['ch04', '控制流程'],
  ['ch05', '函数详解'], ['ch06', '数组与字符串'], ['ch07', '指针深入'], ['ch08', '结构体与联合体'],
  ['ch09', '文件操作'], ['ch10', '内存管理与预处理器'], ['ch11', '调试与最佳实践'], ['ch12', '综合项目实战']
];

function renderLegacyLibrary() {
  const tabs = document.querySelector('#legacyTabs');
  if (!tabs || typeof chapters === 'undefined') return;
  tabs.innerHTML = legacyChapters.map(([id, title], index) => `<button class="module-tab ${index === 0 ? 'selected' : ''}" data-legacy="${id}">第 ${index + 1} 章<strong>${title}</strong></button>`).join('');
  const show = id => {
    const source = chapters[id] || '';
    const html = source.replace(/^# (.+)$/gm, '<h2>$1</h2>').replace(/^## (.+)$/gm, '<h3>$1</h3>').replace(/^### (.+)$/gm, '<h4>$1</h4>').replace(/```([\s\S]*?)```/g, '<pre class="lesson-code"><code>$1</code></pre>');
    document.querySelector('#legacyLesson').innerHTML = `<article class="module-card legacy-reader">${html}</article>`;
    document.querySelectorAll('[data-legacy]').forEach(tab => tab.classList.toggle('selected', tab.dataset.legacy === id));
  };
  document.querySelectorAll('[data-legacy]').forEach(tab => tab.addEventListener('click', () => show(tab.dataset.legacy)));
  show('ch01');
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-reveal]');
  if (!button) return;
  const target = document.querySelector(`#${button.dataset.reveal}`);
  target.classList.toggle('hidden');
  button.textContent = target.classList.contains('hidden') ? button.dataset.reveal.includes('answer') ? '查看参考答案' : '查看提示' : '收起';
});

document.querySelector('#explainCode').addEventListener('click', () => document.querySelector('#codeExplanation').classList.toggle('hidden'));
document.querySelector('#checkAnswer').addEventListener('click', () => {
  const feedback = document.querySelector('#answerFeedback');
  const input = document.querySelector('#answerInput');
  if (input.value.trim() === '12') {
    feedback.textContent = '回答正确。*p 修改的就是 n 本身，所以 n 从 7 变为 12。';
    feedback.className = 'feedback success';
  } else {
    feedback.textContent = '先写出 p 指向谁，再看 *p 修改了哪个变量。';
    feedback.className = 'feedback error';
  }
});
document.querySelector('#answerInput').addEventListener('keydown', event => {
  if (event.key === 'Enter') document.querySelector('#checkAnswer').click();
});
document.querySelector('#completeLesson').addEventListener('click', () => {
  saved.practices['0-0'] = true;
  saved.practices['0-1'] = true;
  saveProgress();
  renderCourse();
  renderRoadmap();
  document.querySelector('#completeLesson').textContent = '指针模块已完成';
});
document.querySelector('#resetProgress').addEventListener('click', () => {
  localStorage.removeItem('c-path-progress');
  location.reload();
});

renderRoadmap();
renderBasics();
renderCourse();
renderChallenges();
renderCodeChecks();
renderLegacyLibrary();

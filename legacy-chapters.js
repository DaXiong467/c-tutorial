const chapters = {};

chapters['welcome'] = `<div class="welcome-page">
    <div class="welcome-hero">
        <h1>C 语言从零到精通</h1>
        <p>系统化学习 C 语言，从基础语法到高级编程，配合 VS2026 实战演练，助你成为 C 语言高手</p>
    </div>
    
    <div class="info-box">
        <h4>为什么学习 C 语言？</h4>
        <p>C 语言是一门强大的通用编程语言，它：</p>
        <ul>
            <li><strong>贴近硬件</strong>：能直接操作内存，理解计算机底层原理</li>
            <li><strong>高效性能</strong>：运行速度快，适合系统级编程</li>
            <li><strong>广泛应用</strong>：操作系统、嵌入式、游戏引擎都离不开它</li>
            <li><strong>学习基础</strong>：掌握 C 后，学习其他语言会更容易</li>
        </ul>
    </div>

    <div class="feature-grid">
        <div class="feature-card" onclick="navigateTo('ch01')">
            <div class="card-icon">&#128214;</div>
            <h3>环境搭建</h3>
            <p>学习如何在 VS2026 中创建 C 语言项目，理解编译过程，编写并运行你的第一个程序</p>
        </div>
        <div class="feature-card" onclick="navigateTo('ch02')">
            <div class="card-icon">&#128230;</div>
            <h3>变量与类型</h3>
            <p>掌握 C 语言的基本数据类型（整数、小数、字符），学会声明变量和类型转换</p>
        </div>
        <div class="feature-card" onclick="navigateTo('ch04')">
            <div class="card-icon">&#128256;</div>
            <h3>控制流程</h3>
            <p>学会使用 if/else 条件判断、switch 多分支选择、for/while 循环控制程序逻辑</p>
        </div>
        <div class="feature-card" onclick="navigateTo('ch05')">
            <div class="card-icon">&#9889;</div>
            <h3>函数编程</h3>
            <p>深入理解函数定义、参数传递方式、递归调用、变量作用域等核心概念</p>
        </div>
        <div class="feature-card" onclick="navigateTo('ch07')">
            <div class="card-icon">&#128073;</div>
            <h3>指针精通</h3>
            <p>攻克 C 语言最难的指针概念，理解内存地址、指针运算和动态内存分配</p>
        </div>
        <div class="feature-card" onclick="navigateTo('ch12')">
            <div class="card-icon">&#128640;</div>
            <h3>项目实战</h3>
            <p>通过学生成绩管理系统等完整项目综合运用所学知识</p>
        </div>
    </div>

    <div class="roadmap-section">
        <h2>&#127758; 学习路线图</h2>
        <div class="roadmap-timeline">
            <div class="roadmap-item" onclick="navigateTo('ch01')">
                <h4>第一阶段：入门基础（第1-2周）</h4>
                <p>搭建开发环境，学习变量、数据类型、运算符等基本概念</p>
            </div>
            <div class="roadmap-item" onclick="navigateTo('ch04')">
                <h4>第二阶段：流程控制（第3-4周）</h4>
                <p>掌握条件判断和循环结构，能够编写有逻辑判断的程序</p>
            </div>
            <div class="roadmap-item" onclick="navigateTo('ch05')">
                <h4>第三阶段：函数与模块（第5-6周）</h4>
                <p>学习函数编程、数组、字符串处理，掌握代码模块化思想</p>
            </div>
            <div class="roadmap-item" onclick="navigateTo('ch07')">
                <h4>第四阶段：指针与内存（第7-8周）</h4>
                <p>深入理解指针、内存管理，这是 C 语言的核心</p>
            </div>
            <div class="roadmap-item" onclick="navigateTo('ch08')">
                <h4>第五阶段：高级特性（第9-10周）</h4>
                <p>学习结构体、文件操作、预处理器等高级特性</p>
            </div>
            <div class="roadmap-item" onclick="navigateTo('ch12')">
                <h4>第六阶段：项目实战（第11-12周）</h4>
                <p>通过完整项目实战，掌握调试技巧和代码最佳实践</p>
            </div>
        </div>
    </div>

    <div class="tip-box">
        <h4>学习建议</h4>
        <ul>
            <li>每学完一个知识点，都要动手写代码练习</li>
            <li>遇到不懂的概念，多画图、多调试、多思考</li>
            <li>不要急于求成，打好基础最重要</li>
            <li>善用 VS2026 的调试工具，观察程序执行过程</li>
        </ul>
    </div>
</div>`;

chapters['ch01'] = `# 第1章：环境搭建与第一个程序

<div class="chapter-meta">
    <span class="tag tag-basic">基础</span>
    <span>&#9201; 预计学习时间：2小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>了解 C 语言的历史背景和应用领域</li>
        <li>学会安装和配置 Visual Studio 2026 开发环境</li>
        <li>掌握创建 C 语言项目的完整步骤</li>
        <li>理解 Hello World 程序的每一行代码</li>
        <li>了解 C 程序从源代码到可执行文件的编译过程</li>
        <li>熟悉 VS2026 的界面布局和常用快捷键</li>
    </ul>
</div>

## 什么是 C 语言？

C 语言是一种通用的、过程式的编程语言，由 **Dennis Ritchie** 于 **1972 年** 在贝尔实验室开发。它最初是为了重写 UNIX 操作系统而设计的，如今已成为世界上使用最广泛的编程语言之一。

### C 语言的发展历史

| 年份 | 事件 |
|------|------|
| 1972 | Dennis Ritchie 在贝尔实验室创造了 C 语言 |
| 1978 | 《The C Programming Language》出版（K&R C） |
| 1989 | ANSI C 标准发布（C89/C90） |
| 1999 | C99 标准发布，增加了许多新特性 |
| 2011 | C11 标准发布，增加了多线程支持 |
| 2018 | C17 标准发布，修正了 C11 的一些问题 |
| 2023 | C23 标准发布，引入了更多现代特性 |

### C 语言的应用领域

C 语言的应用非常广泛，几乎涵盖了计算机科学的各个领域：

- **操作系统开发**：Linux、Windows、macOS 的内核都是用 C 语言编写的
- **嵌入式系统**：单片机、物联网设备、汽车电子等
- **编译器开发**：许多编程语言的编译器都是用 C 语言实现的
- **数据库系统**：MySQL、PostgreSQL、SQLite 等
- **游戏引擎**：底层图形渲染、物理引擎等
- **网络编程**：网络协议栈、服务器程序等

<div class="tip-box">
    <h4>为什么学习 C 语言？</h4>
    <p>C 语言是学习计算机科学的基础。通过学习 C 语言，你将深入理解内存管理、指针、数据结构等核心概念。掌握 C 语言后，学习 C++、Java、Python 等其他语言会更加容易。</p>
</div>

## 安装 Visual Studio 2026

Visual Studio 2026 是微软推出的最新集成开发环境（IDE），它提供了强大的代码编辑、调试和项目管理功能，是学习 C 语言的理想工具。

### 下载步骤

1. 访问 Visual Studio 官方网站（https://visualstudio.microsoft.com）
2. 点击 **"免费下载"** 按钮，选择 **Community** 版本（免费，适合个人学习和小型团队）
3. 运行下载的安装程序 \`vs_community.exe\`

### 选择工作负载

在安装向导中，你需要选择 **"使用 C++ 的桌面开发"** 工作负载，这会自动包含 C 语言所需的所有组件：

| 组件名称 | 说明 | 是否必需 |
|----------|------|----------|
| MSVC v143 - VS 2026 C++ x64/x86 生成工具 | C/C++ 编译器工具链 | &#10004; 必需 |
| Windows 11 SDK（最新版本） | Windows 平台开发库 | &#10004; 必需 |
| C++ CMake 工具 | 项目构建工具 | &#10004; 必需 |
| C++ ATL | COM 组件库 | 可选 |
| IntelliCode | AI 代码补全 | 推荐 |

<div class="warning-box">
    <h4>安装注意事项</h4>
    <p>安装过程需要下载约 6-10 GB 的文件，请确保网络连接稳定。安装完成后需要重启电脑才能正常使用。</p>
</div>

## 创建第一个 C 语言项目

### 新建项目

1. 打开 Visual Studio 2026
2. 点击 **"创建新项目"**
3. 在搜索框中输入 **"空项目"**，选择 **"空项目（C++）"**
4. 点击 **"下一步"**
5. 输入项目名称，例如 \`HelloWorld\`
6. 选择保存位置，点击 **"创建"**

### 添加 C 源文件

1. 在 **解决方案资源管理器** 中，右键点击 **"源文件"** 文件夹
2. 选择 **"添加" > "新建项"**
3. 选择 **"C++ 文件(.cpp)"**，将文件名改为 \`main.c\`（注意后缀是 \`.c\` 不是 \`.cpp\`）
4. 点击 **"添加"**

<div class="tip-box">
    <h4>为什么要用 .c 后缀？</h4>
    <p>使用 \`.c\` 后缀告诉编译器这是一个 C 语言文件，而不是 C++ 文件。虽然 \`.cpp\` 文件也能编译 C 代码，但使用 \`.c\` 可以确保编译器按照 C 语言的标准来处理代码。</p>
</div>

## 你的第一个 C 程序

在 \`main.c\` 文件中输入以下代码：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    printf("欢迎来到 C 语言的世界！\\n");
    printf("这是我的第一个 C 程序\\n");
    return 0;
}
</code></pre>

### 运行程序

按下 **Ctrl + F5**（开始执行但不调试），或者点击菜单 **"调试" > "开始执行（不调试）"**。

你将看到控制台窗口输出：

\`\`\`
Hello, World!
欢迎来到 C 语言的世界！
这是我的第一个 C 程序
\`\`\`

### 逐行代码解析

| 行号 | 代码 | 说明 |
|------|------|------|
| 1 | \`#include <stdio.h>\` | **预处理指令**：将标准输入输出头文件包含到程序中 |
| 3 | \`int main() {\` | **主函数**定义：程序的入口点，每个 C 程序必须有且只有一个 main 函数 |
| 4 | \`printf("Hello, World!\\n");\` | 调用 printf 函数输出文字，\`\\n\` 表示换行 |
| 5 | \`printf("欢迎来到 C 语言的世界！\\n");\` | 输出中文字符 |
| 6 | \`printf("这是我的第一个 C 程序\\n");\` | 继续输出文字 |
| 7 | \`return 0;\` | 返回 0 给操作系统，表示程序正常结束 |
| 8 | \`}\` | 函数体结束 |

<div class="info-box">
    <h4>关于 printf 函数</h4>
    <p><code>printf</code> 是 C 语言中最常用的输出函数，它定义在 <code>stdio.h</code> 头文件中。函数名中的 "f" 代表 "format"（格式化），因为它是格式化输出函数。我们将在后续章节中详细介绍它的各种格式化用法。</p>
</div>

## C 程序的基本结构

每个 C 程序都遵循以下基本结构：

<pre><code class="language-c">
// 1. 预处理指令区域
#include <stdio.h>    // 包含头文件
#define PI 3.14159     // 宏定义（可选）

// 2. 函数声明区域（可选）
void sayHello(void);

// 3. 主函数（程序入口）
int main() {
    // 4. 变量声明
    int age = 20;
    
    // 5. 程序逻辑
    printf("年龄：%d\\n", age);
    sayHello();
    
    // 6. 返回值
    return 0;
}

// 7. 函数定义
void sayHello(void) {
    printf("你好！\\n");
}
</code></pre>

## 理解编译过程

C 程序从源代码到可执行文件，需要经过四个阶段：

### 1. 预处理（Preprocessing）

预处理器会处理所有以 \`#\` 开头的指令：

- \`#include\`：将头文件内容插入到代码中
- \`#define\`：替换宏定义
- \`#ifdef\` 等：处理条件编译

### 2. 编译（Compilation）

编译器将预处理后的 C 代码转换为汇编代码，然后进一步转换为目标文件（\`.obj\`）。在这个阶段会检查语法错误。

### 3. 汇编（Assembly）

汇编器将汇编代码转换为机器码（二进制指令），生成目标文件。

### 4. 链接（Linking）

链接器将多个目标文件和库文件合并，生成最终的可执行文件（\`.exe\`）。

\`\`\`
源代码(.c) → 预处理 → 编译 → 汇编 → 链接 → 可执行文件(.exe)
\`\`\`

<div class="tip-box">
    <h4>VS2026 帮你完成了这些步骤</h4>
    <p>在 Visual Studio 2026 中，当你按下 Ctrl+F5 时，IDE 会自动完成上述所有编译步骤。你不需要手动执行每个阶段。但如果将来使用命令行编译（如 gcc），了解这些步骤会非常有帮助。</p>
</div>

## VS2026 常用快捷键

熟练使用快捷键可以大大提高编程效率：

| 快捷键 | 功能 |
|--------|------|
| **Ctrl + F5** | 运行程序（不调试） |
| **F5** | 启动调试 |
| **F9** | 设置/取消断点 |
| **F10** | 逐过程（Step Over） |
| **F11** | 逐语句（Step Into） |
| **Ctrl + K, D** | 格式化代码 |
| **Ctrl + /** | 注释/取消注释 |
| **Ctrl + Shift + B** | 生成解决方案 |
| **Ctrl + F** | 查找 |
| **Ctrl + H** | 替换 |

## 实战练习

<div class="info-box">
    <h4>练习题</h4>
    <ul>
        <li><strong>练习1</strong>：修改 Hello World 程序，输出你自己的名字和今天的日期</li>
        <li><strong>练习2</strong>：编写一个程序，使用多个 printf 语句输出一个简单的图形（如三角形或矩形）</li>
        <li><strong>练习3</strong>：尝试使用 <code>\\t</code>（制表符）和 <code>\\n</code>（换行符）来格式化输出</li>
    </ul>
</div>

<pre><code class="language-c">
// 练习2参考代码：输出一个简单的三角形
#include <stdio.h>

int main() {
    printf("    *\\n");
    printf("   ***\\n");
    printf("  *****\\n");
    printf(" *******\\n");
    printf("*********\\n");
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. C 语言是由 Dennis Ritchie 于 1972 年开发的通用编程语言
2. 如何在 VS2026 中安装 C/C++ 开发环境
3. 如何创建 C 语言项目并添加 \`.c\` 源文件
4. Hello World 程序的每一行代码的含义
5. C 程序的基本结构（预处理、主函数、函数定义）
6. 编译过程的四个阶段：预处理、编译、汇编、链接
7. VS2026 的常用快捷键

<div class="chapter-nav">
    <div></div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch02')">
        <div class="btn-label">下一章</div>
        <div>第2章：变量与数据类型 &#8594;</div>
    </div>
</div>`;

chapters['ch02'] = `# 第2章：变量与数据类型

<div class="chapter-meta">
    <span class="tag tag-basic">基础</span>
    <span>&#9201; 预计学习时间：3小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>理解变量的概念和内存中的存储方式</li>
        <li>掌握 C 语言的基本数据类型：整数、浮点数、字符</li>
        <li>学会使用 sizeof 运算符查看数据类型大小</li>
        <li>熟练使用格式说明符进行输入输出</li>
        <li>理解常量的定义方式</li>
        <li>掌握自动类型转换和强制类型转换</li>
    </ul>
</div>

## 什么是变量？

变量是程序中用于存储数据的命名内存空间。你可以把变量想象成一个有标签的盒子，标签是变量名，盒子里装的是数据。

### 变量的声明与初始化

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 声明变量（只声明，未赋初值）
    int age;
    
    // 初始化变量（声明的同时赋值）
    int score = 95;
    
    // 先声明后赋值
    age = 18;
    
    // 同时声明多个同类型变量
    int a, b, c;
    int x = 1, y = 2, z = 3;
    
    printf("年龄：%d\\n", age);
    printf("分数：%d\\n", score);
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>未初始化的变量</h4>
    <p>在 C 语言中，声明但未初始化的局部变量的值是<strong>不确定的</strong>（垃圾值）。使用未初始化的变量是导致程序 bug 的常见原因。建议在声明变量时总是进行初始化。</p>
</div>

### 变量命名规则

| 规则 | 正确示例 | 错误示例 |
|------|----------|----------|
| 只能包含字母、数字、下划线 | \`my_age\` | \`my-age\` |
| 不能以数字开头 | \`age2\` | \`2age\` |
| 不能使用 C 语言关键字 | \`myInt\` | \`int\` |
| 区分大小写 | \`Age\` ≠ \`age\` | - |
| 建议有意义的名称 | \`studentCount\` | \`sc\` |

**C 语言关键字（不能用作变量名）**：

\`int\`, \`float\`, \`double\`, \`char\`, \`void\`, \`return\`, \`if\`, \`else\`, \`for\`, \`while\`, \`do\`, \`switch\`, \`case\`, \`break\`, \`continue\`, \`struct\`, \`union\`, \`enum\`, \`typedef\`, \`const\`, \`static\`, \`extern\`, \`sizeof\`, \`NULL\`

## 整数类型

C 语言提供了多种整数类型，以适应不同的存储需求：

| 类型 | 关键字 | 字节数 | 取值范围 |
|------|--------|--------|----------|
| 短整型 | \`short\` | 2 | -32,768 ~ 32,767 |
| 整型 | \`int\` | 4 | -2,147,483,648 ~ 2,147,483,647 |
| 长整型 | \`long\` | 4 | -2,147,483,648 ~ 2,147,483,647 |
| 长长整型 | \`long long\` | 8 | 约 -9.2 x 10^18 ~ 9.2 x 10^18 |
| 无符号整型 | \`unsigned int\` | 4 | 0 ~ 4,294,967,295 |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    short temperature = 36;
    int population = 1400000000;
    long long distance = 384400000LL;  // 月球距离（米）
    unsigned int positiveOnly = 42;
    
    printf("温度：%hd\\n", temperature);
    printf("人口：%d\\n", population);
    printf("距离：%lld 米\\n", distance);
    printf("无符号数：%u\\n", positiveOnly);
    
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>何时使用 long long？</h4>
    <p>当数据可能超出 int 的范围（约 21 亿）时，应该使用 <code>long long</code>。例如：文件大小、人口数量、天文距离等。注意 <code>long long</code> 字面量要加 <code>LL</code> 后缀。</p>
</div>

## 浮点类型

浮点类型用于表示小数：

| 类型 | 关键字 | 字节数 | 精度 | 示例 |
|------|--------|--------|------|------|
| 单精度 | \`float\` | 4 | 约 6-7 位有效数字 | \`3.14f\` |
| 双精度 | \`double\` | 8 | 约 15-16 位有效数字 | \`3.14159\` |
| 长双精度 | \`long double\` | 12/16 | 更高精度 | \`3.14159265L\` |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    float price = 9.99f;           // float 字面量加 f 后缀
    double pi = 3.14159265358979;  // double 是默认浮点类型
    long double precise = 3.141592653589793238L;
    
    printf("价格：%.2f 元\\n", price);    // .2f 表示保留2位小数
    printf("圆周率：%.15f\\n", pi);
    
    // 科学计数法
    double lightSpeed = 3.0e8;    // 3.0 x 10^8
    printf("光速：%.0f m/s\\n", lightSpeed);
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>浮点数精度问题</h4>
    <p>浮点数在计算机中是近似存储的，不能用来比较是否相等。例如 <code>0.1 + 0.2</code> 的结果不等于 <code>0.3</code>，而是 <code>0.30000000000000004</code>。比较浮点数时应使用误差范围。</p>
</div>

## 字符类型

字符类型 \`char\` 用于存储单个字符，占用 1 个字节。在内存中，字符实际上是用 ASCII 码（整数）存储的。

<pre><code class="language-c">
#include <stdio.h>

int main() {
    char letter = 'A';
    char digit = '5';
    char symbol = '#';
    char newline = '\\n';   // 转义字符
    
    printf("字母：%c\\n", letter);
    printf("ASCII 码值：%d\\n", letter);  // 输出 65
    
    // 字符运算
    char lower = letter + 32;  // 'A'(65) + 32 = 'a'(97)
    printf("小写：%c\\n", lower);
    
    // 常用转义字符
    printf("换行符\\\\n 制表符\\\\t 反斜杠\\\\\\\\\\n");
    printf("输出引号：\\"Hello\\"\\n");
    
    return 0;
}
</code></pre>

### 常用转义字符表

| 转义字符 | 含义 | ASCII 码 |
|----------|------|----------|
| \`\\n\` | 换行 | 10 |
| \`\\t\` | 制表符（Tab） | 9 |
| \`\\\\\` | 反斜杠 | 92 |
| \`\\'\` | 单引号 | 39 |
| \`\\"\` | 双引号 | 34 |
| \`\\0\` | 空字符（字符串结束标志） | 0 |
| \`\\r\` | 回车 | 13 |

## sizeof 运算符

\`sizeof\` 用于获取数据类型或变量所占的字节数：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    printf("char:      %zu 字节\\n", sizeof(char));
    printf("short:     %zu 字节\\n", sizeof(short));
    printf("int:       %zu 字节\\n", sizeof(int));
    printf("long:      %zu 字节\\n", sizeof(long));
    printf("long long: %zu 字节\\n", sizeof(long long));
    printf("float:     %zu 字节\\n", sizeof(float));
    printf("double:    %zu 字节\\n", sizeof(double));
    
    // 也可以对变量使用
    int num = 100;
    printf("num 变量:  %zu 字节\\n", sizeof(num));
    
    return 0;
}
</code></pre>

<div class="info-box">
    <h4>sizeof 的返回值</h4>
    <p><code>sizeof</code> 的返回值类型是 <code>size_t</code>（无符号整数），使用 <code>%zu</code> 格式说明符来打印。在不同的系统上，各种数据类型的大小可能不同，所以用 <code>sizeof</code> 来确认是一个好习惯。</p>
</div>

## 格式说明符

\`printf\` 和 \`scanf\` 使用格式说明符来控制数据的输入输出格式：

| 格式说明符 | 适用类型 | 示例 |
|------------|----------|------|
| \`%d\` | int | \`printf("%d", 42)\` |
| \`%ld\` | long | \`printf("%ld", 100000L)\` |
| \`%lld\` | long long | \`printf("%lld", 99999999LL)\` |
| \`%u\` | unsigned int | \`printf("%u", 42)\` |
| \`%f\` | float/double | \`printf("%f", 3.14)\` |
| \`%lf\` | double（scanf 中） | \`scanf("%lf", &d)\` |
| \`%e\` | 科学计数法 | \`printf("%e", 3.14e10)\` |
| \`%c\` | char | \`printf("%c", 'A')\` |
| \`%s\` | 字符串 | \`printf("%s", "Hello")\` |
| \`%x\` | 十六进制 | \`printf("%x", 255)\` → \`ff\` |
| \`%o\` | 八进制 | \`printf("%o", 255)\` → \`377\` |
| \`%%\` | 输出 % 本身 | \`printf("100%%")\` |
| \`%p\` | 指针地址 | \`printf("%p", &num)\` |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // printf 格式化输出
    int num = 42;
    printf("十进制：%d\\n", num);
    printf("十六进制：%x\\n", num);
    printf("八进制：%o\\n", num);
    
    // 控制宽度和精度
    double price = 12.5;
    printf("默认：%f\\n", price);        // 12.500000
    printf("保留2位：%.2f\\n", price);   // 12.50
    printf("宽度10：%10.2f\\n", price);  // "     12.50"
    printf("左对齐：%-10.2f!\\n", price); // "12.50     !"
    printf("补零：%010.2f\\n", price);   // "0000012.50"
    
    // scanf 格式化输入
    int age;
    printf("请输入你的年龄：");
    scanf("%d", &age);  // 注意 & 符号！
    printf("你 %d 岁了\\n", age);
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>scanf 中的 & 符号</h4>
    <p>使用 <code>scanf</code> 读取数据时，变量名前必须加 <code>&</code>（取地址符）。忘记加 <code>&</code> 是初学者最常犯的错误之一，它会导致程序崩溃。</p>
</div>

## 常量

常量是程序运行期间值不能改变的量。有两种定义方式：

### 使用 #define 宏定义

<pre><code class="language-c">
#include <stdio.h>

// 宏定义常量（预处理阶段替换，不占内存）
#define PI 3.14159
#define MAX_SIZE 100
#define SCHOOL_NAME "清华大学"

int main() {
    double radius = 5.0;
    double area = PI * radius * radius;
    printf("圆的面积：%.2f\\n", area);
    printf("学校：%s\\n", SCHOOL_NAME);
    return 0;
}
</code></pre>

### 使用 const 关键字

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // const 常量（占内存，有类型检查）
    const double PI = 3.14159;
    const int MAX_SCORE = 100;
    
    // PI = 3.14;  // 错误！不能修改 const 常量
    
    printf("圆周率：%.5f\\n", PI);
    printf("满分：%d\\n", MAX_SCORE);
    
    return 0;
}
</code></pre>

| 特性 | #define | const |
|------|---------|-------|
| 处理阶段 | 预处理阶段文本替换 | 编译阶段处理 |
| 类型检查 | 无 | 有 |
| 内存占用 | 不占内存 | 占用内存 |
| 调试 | 不方便 | 方便 |
| 作用域 | 从定义到文件末尾 | 遵循变量作用域规则 |

## 类型转换

### 隐式类型转换（自动）

当不同类型的数据混合运算时，C 语言会自动将较小的类型转换为较大的类型：

\`\`\`
char → short → int → long → long long → float → double → long double
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int a = 10;
    double b = 3.0;
    
    // int 自动转换为 double
    double result = a / b;
    printf("10 / 3.0 = %f\\n", result);  // 3.333333
    
    // 整数除法 vs 浮点除法
    int c = 10, d = 3;
    printf("整数除法 10/3 = %d\\n", c / d);       // 3（截断小数）
    printf("浮点除法 10/3 = %f\\n", (double)c / d); // 3.333333
    
    // char 自动转换为 int
    char ch = 'A';
    int ascii = ch;
    printf("'%c' 的 ASCII 值是 %d\\n", ch, ascii);
    
    return 0;
}
</code></pre>

### 显式类型转换（强制）

使用 \`(类型名)\` 进行强制类型转换：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    double pi = 3.14159;
    int intPi = (int)pi;     // 截断小数部分，结果为 3
    printf("强制转换：%d\\n", intPi);
    
    int total = 17, count = 5;
    double average = (double)total / count;  // 先转换再除法
    printf("平均值：%.2f\\n", average);        // 3.40
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>整数溢出</h4>
    <p>当数值超出类型的范围时会发生溢出。例如 <code>int</code> 的最大值约为 21 亿，如果存储 2147483647 + 1，结果会变成负数。在进行大数运算时要特别注意。</p>
</div>

## 本章小结

在本章中，我们学习了：

1. 变量是命名的内存空间，使用前必须声明
2. 整数类型：short、int、long、long long 及其无符号版本
3. 浮点类型：float（单精度）、double（双精度）
4. 字符类型：char，本质是 ASCII 码整数
5. sizeof 运算符用于获取类型的字节大小
6. 格式说明符：%d、%f、%c、%s 等控制输入输出格式
7. 常量可以用 #define 或 const 定义
8. 类型转换：隐式（自动）和显式（强制）

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch01')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第1章：环境搭建与第一个程序</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch03')">
        <div class="btn-label">下一章</div>
        <div>第3章：运算符与表达式 &#8594;</div>
    </div>
</div>`;

chapters['ch03'] = `# 第3章：运算符与表达式

<div class="chapter-meta">
    <span class="tag tag-basic">基础</span>
    <span>&#9201; 预计学习时间：3小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>掌握算术运算符、赋值运算符的使用</li>
        <li>理解关系运算符和逻辑运算符</li>
        <li>了解位运算符的基本操作</li>
        <li>掌握三目运算符的用法</li>
        <li>熟记运算符优先级和结合性</li>
        <li>理解自动类型提升规则</li>
    </ul>
</div>

## 算术运算符

算术运算符用于执行基本的数学运算：

| 运算符 | 名称 | 示例 | 结果 |
|--------|------|------|------|
| \`+\` | 加法 | \`5 + 3\` | \`8\` |
| \`-\` | 减法 | \`5 - 3\` | \`2\` |
| \`*\` | 乘法 | \`5 * 3\` | \`15\` |
| \`/\` | 除法 | \`5 / 3\` | \`1\`（整数除法） |
| \`%\` | 取余 | \`5 % 3\` | \`2\` |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int a = 10, b = 3;
    
    printf("a + b = %d\\n", a + b);   // 13
    printf("a - b = %d\\n", a - b);   // 7
    printf("a * b = %d\\n", a * b);   // 30
    printf("a / b = %d\\n", a / b);   // 3（不是3.333）
    printf("a %% b = %d\\n", a % b);  // 1（10 ÷ 3 = 3 余 1）
    
    // 整数除法会截断小数部分
    printf("10 / 3 = %d\\n", 10 / 3);       // 3
    printf("10.0 / 3 = %f\\n", 10.0 / 3);   // 3.333333
    
    // 取余运算符只能用于整数
    printf("17 %% 5 = %d\\n", 17 % 5);  // 2
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>整数除法陷阱</h4>
    <p>两个整数相除，结果仍然是整数，小数部分会被截断。例如 <code>10 / 3</code> 的结果是 <code>3</code> 而不是 <code>3.333</code>。如果需要小数结果，至少有一个操作数必须是浮点数：<code>10.0 / 3</code> 或 <code>(double)10 / 3</code>。</p>
</div>

## 赋值运算符

| 运算符 | 示例 | 等价于 | 说明 |
|--------|------|--------|------|
| \`=\` | \`a = 10\` | - | 基本赋值 |
| \`+=\` | \`a += 5\` | \`a = a + 5\` | 加后赋值 |
| \`-=\` | \`a -= 5\` | \`a = a - 5\` | 减后赋值 |
| \`*=\` | \`a *= 5\` | \`a = a * 5\` | 乘后赋值 |
| \`/=\` | \`a /= 5\` | \`a = a / 5\` | 除后赋值 |
| \`%=\` | \`a %= 5\` | \`a = a % 5\` | 取余后赋值 |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int score = 80;
    
    score += 10;   // score = score + 10 = 90
    printf("加分后：%d\\n", score);
    
    score -= 5;    // score = score - 5 = 85
    printf("减分后：%d\\n", score);
    
    score *= 2;    // score = score * 2 = 170
    printf("翻倍后：%d\\n", score);
    
    score /= 3;    // score = score / 3 = 56
    printf("除以3：%d\\n", score);
    
    return 0;
}
</code></pre>

## 自增和自减运算符

| 运算符 | 名称 | 说明 |
|--------|------|------|
| \`++i\` | 前置自增 | 先加1，再使用值 |
| \`i++\` | 后置自增 | 先使用值，再加1 |
| \`--i\` | 前置自减 | 先减1，再使用值 |
| \`i--\` | 后置自减 | 先使用值，再减1 |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int a = 5, b = 5;
    
    // 前置 vs 后置
    printf("a = %d, ++a = %d\\n", a, ++a);  // 先加再用：6, 6
    printf("b = %d, b++ = %d\\n", b, b++);  // 先用再加：5, 6（之后b变为6）
    
    // 单独使用时没有区别
    int i = 0;
    i++;   // 等价于 ++i; 等价于 i += 1;
    printf("i = %d\\n", i);  // 1
    
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>建议</h4>
    <p>在单独使用时，<code>i++</code> 和 <code>++i</code> 没有区别。在表达式中使用时，建议写清楚意图，避免在复杂表达式中使用自增自减运算符，以提高代码可读性。</p>
</div>

## 关系运算符

关系运算符用于比较两个值，结果为 **1（真）** 或 **0（假）**：

| 运算符 | 含义 | 示例 | 结果 |
|--------|------|------|------|
| \`==\` | 等于 | \`5 == 5\` | \`1\` |
| \`!=\` | 不等于 | \`5 != 3\` | \`1\` |
| \`>\` | 大于 | \`5 > 3\` | \`1\` |
| \`<\` | 小于 | \`5 < 3\` | \`0\` |
| \`>=\` | 大于等于 | \`5 >= 5\` | \`1\` |
| \`<=\` | 小于等于 | \`5 <= 3\` | \`0\` |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int a = 10, b = 20;
    
    printf("%d == %d → %d\\n", a, b, a == b);  // 0
    printf("%d != %d → %d\\n", a, b, a != b);  // 1
    printf("%d >  %d → %d\\n", a, b, a > b);   // 0
    printf("%d <  %d → %d\\n", a, b, a < b);   // 1
    printf("%d >= %d → %d\\n", a, b, a >= b);  // 0
    printf("%d <= %d → %d\\n", a, b, a <= b);  // 1
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>== 和 = 的区别</h4>
    <p><code>==</code> 是比较运算符（判断是否相等），<code>=</code> 是赋值运算符。初学者经常把 <code>if (a == 5)</code> 写成 <code>if (a = 5)</code>，这会把 5 赋值给 a，条件永远为真。VS2026 会对这种情况发出警告。</p>
</div>

## 逻辑运算符

逻辑运算符用于组合多个条件：

| 运算符 | 名称 | 含义 | 示例 |
|--------|------|------|------|
| \`&&\` | 逻辑与 | 两个条件都为真才为真 | \`a > 0 && a < 100\` |
| \`\\|\\|\` | 逻辑或 | 至少一个条件为真就为真 | \`a < 0 \\|\\| a > 100\` |
| \`!\` | 逻辑非 | 取反 | \`!(a > 5)\` |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int age = 25;
    int score = 85;
    
    // 逻辑与：年龄在18-60之间
    if (age >= 18 && age <= 60) {
        printf("成年人\\n");
    }
    
    // 逻辑或：不及格或缺考
    if (score < 60 || score == -1) {
        printf("需要补考\\n");
    } else {
        printf("成绩合格\\n");
    }
    
    // 逻辑非
    int isStudent = 0;
    if (!isStudent) {
        printf("不是学生\\n");
    }
    
    // 短路求值
    int x = 0;
    if (x != 0 && 10 / x > 2) {
        // 当 x == 0 时，&& 左边为假，右边不会执行（避免除以0）
        printf("条件成立\\n");
    }
    
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>短路求值</h4>
    <p>C 语言的逻辑运算符具有"短路"特性：<br>
    - 对于 <code>&&</code>：如果左边为假，右边不会执行<br>
    - 对于 <code>||</code>：如果左边为真，右边不会执行<br>
    这在避免空指针访问和除零错误时非常有用。</p>
</div>

## 位运算符

位运算符直接操作数据的二进制位：

| 运算符 | 名称 | 示例 | 说明 |
|--------|------|------|------|
| \`&\` | 按位与 | \`5 & 3\` → \`1\` | 两位都为1才为1 |
| \`\\|\` | 按位或 | \`5 \\| 3\` → \`7\` | 至少一位为1就为1 |
| \`^\` | 按位异或 | \`5 ^ 3\` → \`6\` | 不同为1，相同为0 |
| \`~\` | 按位取反 | \`~5\` → \`-6\` | 0变1，1变0 |
| \`<<\` | 左移 | \`5 << 1\` → \`10\` | 左移一位相当于乘2 |
| \`>>\` | 右移 | \`5 >> 1\` → \`2\` | 右移一位相当于除2 |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 5 = 0101, 3 = 0011
    printf("5 & 3 = %d\\n", 5 & 3);   // 0001 = 1
    printf("5 | 3 = %d\\n", 5 | 3);   // 0111 = 7
    printf("5 ^ 3 = %d\\n", 5 ^ 3);   // 0110 = 6
    
    // 移位运算
    printf("5 << 1 = %d\\n", 5 << 1);  // 1010 = 10（乘以2）
    printf("5 >> 1 = %d\\n", 5 >> 1);  // 0010 = 2（除以2）
    
    // 实用技巧：判断奇偶
    int num = 7;
    if (num & 1) {
        printf("%d 是奇数\\n", num);
    } else {
        printf("%d 是偶数\\n", num);
    }
    
    // 交换两个数（不用临时变量）
    int a = 10, b = 20;
    a ^= b; b ^= a; a ^= b;
    printf("交换后：a=%d, b=%d\\n", a, b);  // a=20, b=10
    
    return 0;
}
</code></pre>

## 三目运算符

三目运算符（条件运算符）是 if-else 的简写形式：

\`\`\`
条件 ? 值1 : 值2
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int a = 10, b = 20;
    
    // 求最大值
    int max = (a > b) ? a : b;
    printf("最大值：%d\\n", max);  // 20
    
    // 判断奇偶
    int num = 7;
    printf("%d 是%s\\n", num, (num % 2 == 0) ? "偶数" : "奇数");
    
    // 取绝对值
    int x = -5;
    int abs_x = (x >= 0) ? x : -x;
    printf("|%d| = %d\\n", x, abs_x);
    
    return 0;
}
</code></pre>

## 运算符优先级

从高到低排列（常用部分）：

| 优先级 | 运算符 | 结合性 |
|--------|--------|--------|
| 1 | \`()\` \`[]\` \`->\` \`.\` | 左到右 |
| 2 | \`!\` \`~\` \`++\` \`--\` \`(type)\` \`sizeof\` | 右到左 |
| 3 | \`*\` \`/\` \`%\` | 左到右 |
| 4 | \`+\` \`-\` | 左到右 |
| 5 | \`<<\` \`>>\` | 左到右 |
| 6 | \`<\` \`<=\` \`>\` \`>=\` | 左到右 |
| 7 | \`==\` \`!=\` | 左到右 |
| 8 | \`&\` | 左到右 |
| 9 | \`^\` | 左到右 |
| 10 | \`\\|\` | 左到右 |
| 11 | \`&&\` | 左到右 |
| 12 | \`\\|\\|\` | 左到右 |
| 13 | \`?:\` | 右到左 |
| 14 | \`=\` \`+=\` \`-=\` 等 | 右到左 |
| 15 | \`,\` | 左到右 |

<div class="tip-box">
    <h4>记忆技巧</h4>
    <p>不需要死记硬背所有优先级。记住常用的几个规则即可：<br>
    1. 括号优先级最高，不确定时多用括号<br>
    2. 算术运算 > 关系运算 > 逻辑运算 > 赋值运算<br>
    3. 单目运算符 > 双目运算符 > 三目运算符</p>
</div>

## 本章小结

在本章中，我们学习了：

1. 算术运算符：+、-、*、/、%，注意整数除法会截断
2. 赋值运算符：=、+=、-=、*=、/=、%=
3. 自增自减：i++（后置）和 ++i（前置）的区别
4. 关系运算符：==、!=、>、<、>=、<=，注意 == 和 = 的区别
5. 逻辑运算符：&&、||、!，具有短路求值特性
6. 位运算符：&、|、^、~、<<、>>，直接操作二进制位
7. 三目运算符：条件 ? 值1 : 值2
8. 运算符优先级：不确定时多用括号

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch02')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第2章：变量与数据类型</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch04')">
        <div class="btn-label">下一章</div>
        <div>第4章：控制流程 &#8594;</div>
    </div>
</div>`;

chapters['ch04'] = `# 第4章：控制流程

<div class="chapter-meta">
    <span class="tag tag-basic">基础</span>
    <span>&#9201; 预计学习时间：4小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>掌握 if、if-else、else if 语句的使用</li>
        <li>理解 switch-case 语句和 break 的作用</li>
        <li>熟练使用 for、while、do-while 三种循环</li>
        <li>掌握 break 和 continue 的区别</li>
        <li>能够使用嵌套循环解决实际问题</li>
    </ul>
</div>

## if 语句

if 语句是最基本的条件判断结构：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int score = 85;
    
    // 基本 if 语句
    if (score >= 60) {
        printf("恭喜，你及格了！\\n");
    }
    
    // if-else 语句
    if (score >= 90) {
        printf("优秀！\\n");
    } else {
        printf("继续努力！\\n");
    }
    
    // else if 链
    if (score >= 90) {
        printf("等级：A（优秀）\\n");
    } else if (score >= 80) {
        printf("等级：B（良好）\\n");
    } else if (score >= 70) {
        printf("等级：C（中等）\\n");
    } else if (score >= 60) {
        printf("等级：D（及格）\\n");
    } else {
        printf("等级：F（不及格）\\n");
    }
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>常见错误：悬空 else</h4>
    <p>在嵌套 if 语句中，else 总是与最近的、未匹配的 if 配对。使用大括号 <code>{}</code> 可以避免歧义，建议始终使用大括号。</p>
</div>

## switch 语句

switch 语句适合处理多分支的等值判断：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int day;
    printf("请输入星期几（1-7）：");
    scanf("%d", &day);
    
    switch (day) {
        case 1:
            printf("星期一\\n");
            break;
        case 2:
            printf("星期二\\n");
            break;
        case 3:
            printf("星期三\\n");
            break;
        case 4:
            printf("星期四\\n");
            break;
        case 5:
            printf("星期五\\n");
            break;
        case 6:
            printf("星期六\\n");
            break;
        case 7:
            printf("星期日\\n");
            break;
        default:
            printf("输入错误！请输入1-7\\n");
            break;
    }
    
    return 0;
}
</code></pre>

### switch 的注意事项

| 注意点 | 说明 |
|--------|------|
| case 值必须是常量 | 不能是变量或表达式 |
| break 不能遗漏 | 否则会"穿透"到下一个 case |
| default 可选 | 但建议加上处理意外情况 |
| case 顺序无关 | 但建议按顺序排列 |

<pre><code class="language-c">
// 利用 fall-through 特性
switch (month) {
    case 1: case 3: case 5: case 7:
    case 8: case 10: case 12:
        printf("31天\\n");
        break;
    case 4: case 6: case 9: case 11:
        printf("30天\\n");
        break;
    case 2:
        printf("28或29天\\n");
        break;
}
</code></pre>

## for 循环

for 循环是 C 语言中最常用的循环结构：

\`\`\`
for (初始化; 条件; 更新) {
    循环体;
}
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 基本 for 循环：打印 1 到 10
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }
    printf("\\n");
    
    // 计算 1 到 100 的和
    int sum = 0;
    for (int i = 1; i <= 100; i++) {
        sum += i;
    }
    printf("1到100的和：%d\\n", sum);  // 5050
    
    // 倒序循环
    for (int i = 10; i >= 1; i--) {
        printf("%d ", i);
    }
    printf("\\n");
    
    // 步长为2
    for (int i = 0; i <= 20; i += 2) {
        printf("%d ", i);  // 打印偶数
    }
    printf("\\n");
    
    return 0;
}
</code></pre>

## while 循环

while 循环在条件为真时重复执行：

\`\`\`
while (条件) {
    循环体;
}
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 计算一个数的位数
    int num = 123456;
    int digits = 0;
    int temp = num;
    
    while (temp > 0) {
        temp /= 10;
        digits++;
    }
    printf("%d 有 %d 位\\n", num, digits);
    
    // 猜数字游戏
    int secret = 42;
    int guess = 0;
    
    printf("猜一个1-100的数字：");
    while (guess != secret) {
        scanf("%d", &guess);
        if (guess > secret) {
            printf("大了！再猜：");
        } else if (guess < secret) {
            printf("小了！再猜：");
        } else {
            printf("恭喜你猜对了！\\n");
        }
    }
    
    return 0;
}
</code></pre>

## do-while 循环

do-while 循环至少执行一次循环体：

\`\`\`
do {
    循环体;
} while (条件);
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int choice;
    
    // 菜单系统：至少显示一次
    do {
        printf("\\n=== 主菜单 ===\\n");
        printf("1. 开始游戏\\n");
        printf("2. 设置选项\\n");
        printf("3. 退出\\n");
        printf("请选择：");
        scanf("%d", &choice);
        
        switch (choice) {
            case 1:
                printf("游戏开始！\\n");
                break;
            case 2:
                printf("设置选项...\\n");
                break;
            case 3:
                printf("再见！\\n");
                break;
            default:
                printf("无效选择，请重试\\n");
        }
    } while (choice != 3);
    
    return 0;
}
</code></pre>

### 三种循环的对比

| 特性 | for | while | do-while |
|------|-----|-------|----------|
| 适用场景 | 循环次数已知 | 循环次数未知 | 至少执行一次 |
| 条件检查 | 循环前 | 循环前 | 循环后 |
| 典型用途 | 遍历数组、计数 | 等待条件满足 | 菜单系统 |

## break 和 continue

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // break：立即跳出循环
    printf("break 示例：\\n");
    for (int i = 1; i <= 10; i++) {
        if (i == 5) break;  // 当 i==5 时跳出循环
        printf("%d ", i);
    }
    printf("\\n");  // 输出：1 2 3 4
    
    // continue：跳过本次循环，进入下一次
    printf("continue 示例（跳过偶数）：\\n");
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue;  // 跳过偶数
        printf("%d ", i);
    }
    printf("\\n");  // 输出：1 3 5 7 9
    
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>break vs continue</h4>
    <p><strong>break</strong>：完全跳出当前循环，执行循环后面的代码。<br>
    <strong>continue</strong>：跳过本次循环的剩余代码，直接进入下一次循环。<br>
    注意：<code>break</code> 只能跳出一层循环，嵌套循环中只能跳出最内层。</p>
</div>

## 嵌套循环

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 打印九九乘法表
    printf("九九乘法表：\\n\\n");
    for (int i = 1; i <= 9; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d×%d=%-4d", j, i, i * j);
        }
        printf("\\n");
    }
    
    printf("\\n");
    
    // 打印直角三角形
    int n = 5;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i; j++) {
            printf(" ");
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    return 0;
}
</code></pre>

## 实战：简易计算器

<pre><code class="language-c">
#include <stdio.h>

int main() {
    double num1, num2, result;
    char operator;
    
    printf("简易计算器\\n");
    printf("格式：数字 运算符 数字（如 3.5 + 2.1）\\n\\n");
    
    do {
        printf("\\n请输入表达式：");
        scanf("%lf %c %lf", &num1, &operator, &num2);
        
        switch (operator) {
            case '+':
                result = num1 + num2;
                printf("结果：%.2f\\n", result);
                break;
            case '-':
                result = num1 - num2;
                printf("结果：%.2f\\n", result);
                break;
            case '*':
                result = num1 * num2;
                printf("结果：%.2f\\n", result);
                break;
            case '/':
                if (num2 != 0) {
                    result = num1 / num2;
                    printf("结果：%.2f\\n", result);
                } else {
                    printf("错误：除数不能为零！\\n");
                }
                break;
            default:
                printf("未知运算符：%c\\n", operator);
        }
        
        printf("继续计算？(y/n): ");
        char cont;
        scanf(" %c", &cont);
        if (cont == 'n' || cont == 'N') break;
        
    } while (1);
    
    printf("感谢使用计算器！\\n");
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. if-else 语句用于条件判断，支持嵌套和 else if 链
2. switch-case 语句适合多分支等值判断，注意 break 的使用
3. for 循环适合已知循环次数的场景
4. while 循环适合条件控制的场景
5. do-while 循环至少执行一次，适合菜单系统
6. break 立即跳出循环，continue 跳过当前迭代
7. 嵌套循环可以解决二维问题（如乘法表）

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch03')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第3章：运算符与表达式</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch05')">
        <div class="btn-label">下一章</div>
        <div>第5章：函数详解 &#8594;</div>
    </div>
</div>`;

chapters['ch05'] = `# 第5章：函数详解

<div class="chapter-meta">
    <span class="tag tag-intermediate">进阶</span>
    <span>&#9201; 预计学习时间：4小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>理解函数的概念和作用</li>
        <li>掌握函数的声明、定义和调用</li>
        <li>理解参数传递机制（值传递）</li>
        <li>掌握递归函数的编写</li>
        <li>理解变量的作用域和生命周期</li>
        <li>学会使用头文件组织代码</li>
    </ul>
</div>

## 什么是函数？

函数是一段完成特定任务的可重用代码块。使用函数可以：

- **代码复用**：避免重复编写相同的代码
- **模块化**：将复杂问题分解为小的子问题
- **可维护性**：修改功能只需修改一处代码
- **可读性**：函数名可以描述代码的功能

<pre><code class="language-c">
#include <stdio.h>

// 函数声明（原型）
int add(int a, int b);
void greet(char name[]);

int main() {
    // 函数调用
    int result = add(10, 20);
    printf("10 + 20 = %d\\n", result);
    
    greet("小明");
    
    return 0;
}

// 函数定义
int add(int a, int b) {
    return a + b;
}

void greet(char name[]) {
    printf("你好，%s！欢迎学习C语言！\\n", name);
}
</code></pre>

## 函数的组成部分

\`\`\`
返回类型 函数名(参数列表) {
    函数体;
    return 返回值;
}
\`\`\`

| 组成部分 | 说明 | 示例 |
|----------|------|------|
| 返回类型 | 函数返回值的类型 | \`int\`、\`void\`、\`double\` |
| 函数名 | 函数的名称 | \`calculateArea\` |
| 参数列表 | 函数接收的输入 | \`(int length, int width)\` |
| 函数体 | 函数的具体实现 | 用 \`{}\` 包围的代码 |
| return | 返回结果给调用者 | \`return length * width;\` |

<div class="tip-box">
    <h4>void 类型</h4>
    <p>当函数不需要返回值时，使用 <code>void</code> 作为返回类型。<code>void</code> 函数中可以省略 <code>return</code> 语句，或使用 <code>return;</code> 提前结束函数。</p>
</div>

## 参数传递：值传递

C 语言中所有参数都是 **值传递**，即将实参的值复制一份给形参。在函数内修改形参不会影响实参。

<pre><code class="language-c">
#include <stdio.h>

// 错误示范：无法交换
void wrongSwap(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
    printf("函数内：a=%d, b=%d\\n", a, b);  // 交换成功（仅在函数内）
}

// 正确做法：使用指针（第7章详解）
void correctSwap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;
    
    wrongSwap(x, y);
    printf("函数外：x=%d, y=%d\\n", x, y);  // 仍然是 10, 20
    
    correctSwap(&x, &y);
    printf("指针交换后：x=%d, y=%d\\n", x, y);  // 20, 10
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>值传递的理解</h4>
    <p>C 语言中函数参数是"单向值传递"。函数接收的是实参的副本，对形参的任何修改都不会影响到原始变量。如果需要在函数中修改外部变量，需要使用指针（将在第7章详细讲解）。</p>
</div>

## 多参数函数

<pre><code class="language-c">
#include <stdio.h>
#include <math.h>

// 计算圆柱体体积
double cylinderVolume(double radius, double height) {
    return 3.14159 * radius * radius * height;
}

// 求多个数的最大值
int max3(int a, int b, int c) {
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    return max;
}

int main() {
    double vol = cylinderVolume(3.0, 5.0);
    printf("圆柱体体积：%.2f\\n", vol);
    
    int biggest = max3(15, 42, 28);
    printf("最大值：%d\\n", biggest);
    
    return 0;
}
</code></pre>

## 递归函数

递归是指函数直接或间接调用自身。每个递归函数都需要：

1. **基准条件**（终止条件）：何时停止递归
2. **递归步骤**：将问题分解为更小的子问题

<pre><code class="language-c">
#include <stdio.h>

// 阶乘：n! = n * (n-1)!
long long factorial(int n) {
    if (n <= 1) return 1;          // 基准条件
    return n * factorial(n - 1);   // 递归步骤
}

// 斐波那契数列
int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// 汉诺塔
void hanoi(int n, char from, char to, char aux) {
    if (n == 1) {
        printf("将盘子 1 从 %c 移到 %c\\n", from, to);
        return;
    }
    hanoi(n - 1, from, aux, to);
    printf("将盘子 %d 从 %c 移到 %c\\n", n, from, to);
    hanoi(n - 1, aux, to, from);
}

int main() {
    printf("5! = %lld\\n", factorial(5));  // 120
    
    printf("斐波那契数列前10项：\\n");
    for (int i = 0; i < 10; i++) {
        printf("%d ", fibonacci(i));
    }
    printf("\\n");
    
    printf("\\n汉诺塔（3个盘子）：\\n");
    hanoi(3, 'A', 'C', 'B');
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>递归的代价</h4>
    <p>每次递归调用都会在栈上分配新的栈帧。如果递归太深，会导致<strong>栈溢出</strong>（Stack Overflow）。对于阶乘和斐波那契等简单问题，使用循环通常比递归更高效。</p>
</div>

## 变量的作用域

### 局部变量

在函数内部声明的变量，只在该函数内有效：

<pre><code class="language-c">
#include <stdio.h>

void funcA() {
    int x = 10;  // funcA 的局部变量
    printf("funcA: x = %d\\n", x);
}

void funcB() {
    int x = 20;  // funcB 的局部变量（与 funcA 的 x 无关）
    printf("funcB: x = %d\\n", x);
}

int main() {
    funcA();  // 输出 10
    funcB();  // 输出 20
    return 0;
}
</code></pre>

### 全局变量

在所有函数外部声明的变量，所有函数都可以访问：

<pre><code class="language-c">
#include <stdio.h>

int count = 0;  // 全局变量

void increment() {
    count++;  // 修改全局变量
}

int main() {
    increment();
    increment();
    increment();
    printf("count = %d\\n", count);  // 3
    return 0;
}
</code></pre>

### 静态局部变量

使用 \`static\` 关键字，变量在函数调用结束后不会销毁：

<pre><code class="language-c">
#include <stdio.h>

void counter() {
    static int count = 0;  // 只初始化一次
    count++;
    printf("调用次数：%d\\n", count);
}

int main() {
    counter();  // 调用次数：1
    counter();  // 调用次数：2
    counter();  // 调用次数：3
    return 0;
}
</code></pre>

### 作用域对比

| 类型 | 声明位置 | 作用域 | 生命周期 |
|------|----------|--------|----------|
| 局部变量 | 函数内部 | 该函数内 | 函数执行期间 |
| 全局变量 | 函数外部 | 整个文件 | 程序运行期间 |
| 静态局部变量 | 函数内部 | 该函数内 | 程序运行期间 |

## 头文件与代码组织

当程序变大时，可以将函数声明放在头文件（\`.h\`）中，定义放在源文件（\`.c\`）中：

<pre><code class="language-c">
// math_utils.h（头文件）
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

int add(int a, int b);
int subtract(int a, int b);
double circleArea(double radius);

#endif
</code></pre>

<pre><code class="language-c">
// math_utils.c（源文件）
#include "math_utils.h"

int add(int a, int b) {
    return a + b;
}

int subtract(int a, int b) {
    return a - b;
}

double circleArea(double radius) {
    return 3.14159 * radius * radius;
}
</code></pre>

<pre><code class="language-c">
// main.c
#include <stdio.h>
#include "math_utils.h"

int main() {
    printf("3 + 5 = %d\\n", add(3, 5));
    printf("10 - 4 = %d\\n", subtract(10, 4));
    printf("圆面积：%.2f\\n", circleArea(5.0));
    return 0;
}
</code></pre>

## 常用标准库函数

| 头文件 | 函数 | 说明 |
|--------|------|------|
| \`stdio.h\` | \`printf\`, \`scanf\` | 输入输出 |
| \`math.h\` | \`sqrt\`, \`pow\`, \`abs\` | 数学运算 |
| \`stdlib.h\` | \`rand\`, \`exit\`, \`malloc\` | 通用工具 |
| \`string.h\` | \`strlen\`, \`strcpy\` | 字符串操作 |
| \`ctype.h\` | \`isalpha\`, \`isdigit\` | 字符判断 |
| \`time.h\` | \`time\`, \`clock\` | 时间函数 |

<pre><code class="language-c">
#include <stdio.h>
#include <math.h>
#include <stdlib.h>
#include <time.h>

int main() {
    // 数学函数
    printf("平方根：%.2f\\n", sqrt(144.0));   // 12.00
    printf("2的10次方：%.0f\\n", pow(2, 10)); // 1024
    printf("绝对值：%d\\n", abs(-42));         // 42
    
    // 随机数
    srand(time(NULL));  // 用当前时间作为种子
    for (int i = 0; i < 5; i++) {
        printf("随机数：%d\\n", rand() % 100);  // 0-99
    }
    
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. 函数是可重用的代码块，用于模块化编程
2. 函数由返回类型、函数名、参数列表和函数体组成
3. C 语言使用值传递，函数内修改参数不影响外部变量
4. 递归函数需要基准条件和递归步骤
5. 变量作用域：局部变量、全局变量、静态局部变量
6. 使用头文件组织代码，实现声明和定义分离
7. 常用标准库函数的使用方法

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch04')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第4章：控制流程</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch06')">
        <div class="btn-label">下一章</div>
        <div>第6章：数组与字符串 &#8594;</div>
    </div>
</div>`;

chapters['ch06'] = `# 第6章：数组与字符串

<div class="chapter-meta">
    <span class="tag tag-intermediate">进阶</span>
    <span>&#9201; 预计学习时间：4小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>掌握一维数组和二维数组的声明与使用</li>
        <li>理解数组在内存中的存储方式</li>
        <li>掌握字符串的定义和常用操作</li>
        <li>熟练使用 string.h 中的字符串函数</li>
        <li>了解数组作为函数参数的传递方式</li>
    </ul>
</div>

## 一维数组

数组是一组相同类型数据的集合，存储在连续的内存空间中。

\`\`\`
类型 数组名[数组大小];
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 数组声明和初始化
    int scores[5] = {90, 85, 78, 92, 88};
    
    // 部分初始化（其余元素自动为0）
    int nums[10] = {1, 2, 3};
    
    // 让编译器自动计算大小
    int data[] = {10, 20, 30, 40};  // 大小为4
    
    // 访问数组元素（下标从0开始）
    printf("第一个成绩：%d\\n", scores[0]);  // 90
    printf("第三个成绩：%d\\n", scores[2]);  // 78
    
    // 修改数组元素
    scores[0] = 95;
    
    // 遍历数组
    printf("所有成绩：\\n");
    int len = sizeof(scores) / sizeof(scores[0]);
    for (int i = 0; i < len; i++) {
        printf("  scores[%d] = %d\\n", i, scores[i]);
    }
    
    // 计算平均分
    int sum = 0;
    for (int i = 0; i < len; i++) {
        sum += scores[i];
    }
    printf("平均分：%.1f\\n", (double)sum / len);
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>数组下标从 0 开始</h4>
    <p>C 语言数组的下标从 0 开始，而不是 1。对于大小为 n 的数组，有效下标范围是 0 到 n-1。访问越界下标（如 <code>scores[5]</code> 对于大小为 5 的数组）会导致未定义行为，可能引发程序崩溃。</p>
</div>

### 数组常用操作

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int arr[] = {64, 25, 12, 22, 11};
    int n = sizeof(arr) / sizeof(arr[0]);
    
    // 查找最大值
    int max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    printf("最大值：%d\\n", max);
    
    // 冒泡排序
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    
    printf("排序后：");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}
</code></pre>

## 二维数组

二维数组可以理解为"数组的数组"，常用于表示表格数据或矩阵。

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 声明 3行4列 的二维数组
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    // 访问元素
    printf("第2行第3列：%d\\n", matrix[1][2]);  // 7
    
    // 遍历二维数组
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            printf("%4d", matrix[i][j]);
        }
        printf("\\n");
    }
    
    // 矩阵转置
    int transposed[4][3];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            transposed[j][i] = matrix[i][j];
        }
    }
    
    printf("\\n转置后：\\n");
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%4d", transposed[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}
</code></pre>

## 字符数组与字符串

在 C 语言中，字符串是以空字符 \`\\0\` 结尾的字符数组。

<pre><code class="language-c">
#include <stdio.h>

int main() {
    // 字符串的几种初始化方式
    char str1[] = "Hello";          // 自动添加 \\0，大小为6
    char str2[6] = {'H', 'e', 'l', 'l', 'o', '\\0'};
    char str3[20] = "Hello";        // 前5个字符+\\\\0，其余为\\\\0
    
    printf("str1 = %s\\n", str1);
    printf("str1 长度：%zu\\n", sizeof(str1) - 1);  // 不含\\\\0
    
    // 字符串输入
    char name[50];
    printf("请输入你的名字：");
    scanf("%49s", name);  // 限制长度防止溢出
    printf("你好，%s！\\n", name);
    
    // 逐个字符处理
    printf("逐字符输出：");
    for (int i = 0; str1[i] != '\\0'; i++) {
        printf("'%c' ", str1[i]);
    }
    printf("\\n");
    
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>字符串与字符数组的区别</h4>
    <p>字符串必须以 <code>\\0</code> 结尾。字符数组 <code>char arr[5] = {'H','e','l','l','o'};</code> 不是字符串（没有 \\0），不能用 %s 打印。而 <code>char str[] = "Hello";</code> 自动在末尾添加 \\0，是合法的字符串。</p>
</div>

## 字符串函数（string.h）

C 标准库提供了丰富的字符串操作函数：

| 函数 | 功能 | 示例 |
|------|------|------|
| \`strlen(s)\` | 获取字符串长度 | \`strlen("Hello")\` → 5 |
| \`strcpy(dest, src)\` | 复制字符串 | \`strcpy(dest, "Hi")\` |
| \`strncpy(dest, src, n)\` | 复制前n个字符 | \`strncpy(d, s, 3)\` |
| \`strcat(dest, src)\` | 拼接字符串 | \`strcat(dest, " World")\` |
| \`strcmp(s1, s2)\` | 比较字符串 | \`strcmp("abc", "abd")\` → 负数 |
| \`strncmp(s1, s2, n)\` | 比较前n个字符 | \`strncmp("abc", "abd", 2)\` → 0 |
| \`strchr(s, c)\` | 查找字符首次出现 | \`strchr("Hello", 'l')\` |
| \`strstr(s1, s2)\` | 查找子串 | \`strstr("Hello", "ll")\` |

<pre><code class="language-c">
#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    
    // strlen - 获取长度
    strcpy(str, "Hello, World!");
    printf("长度：%zu\\n", strlen(str));  // 13
    
    // strcpy - 复制字符串
    char dest[50];
    strcpy(dest, "C Programming");
    printf("复制：%s\\n", dest);
    
    // strcat - 拼接字符串
    char greeting[100] = "Hello";
    strcat(greeting, ", ");
    strcat(greeting, "World!");
    printf("拼接：%s\\n", greeting);
    
    // strcmp - 比较字符串
    char a[] = "apple";
    char b[] = "banana";
    int result = strcmp(a, b);
    if (result < 0) {
        printf("\\"%s\\" < \\"%s\\"\\n", a, b);
    } else if (result > 0) {
        printf("\\"%s\\" > \\"%s\\"\\n", a, b);
    } else {
        printf("\\"%s\\" == \\"%s\\"\\n", a, b);
    }
    
    // strstr - 查找子串
    char *pos = strstr("Hello, World!", "World");
    if (pos != NULL) {
        printf("找到子串，位置：%ld\\n", pos - "Hello, World!");
    }
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>缓冲区溢出风险</h4>
    <p><code>strcpy</code> 不会检查目标数组的大小，如果源字符串比目标数组长，会导致缓冲区溢出。建议使用 <code>strncpy</code> 或在使用前检查长度。</p>
</div>

## 数组作为函数参数

数组传递给函数时，传递的是数组的首地址（不是复制整个数组）：

<pre><code class="language-c">
#include <stdio.h>

// 数组作为参数（需要额外传递长度）
void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

// 计算数组平均值
double average(int arr[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    return (double)sum / n;
}

// 数组反转
void reverse(int arr[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int temp = arr[i];
        arr[i] = arr[n - 1 - i];
        arr[n - 1 - i] = temp;
    }
}

int main() {
    int data[] = {1, 2, 3, 4, 5};
    int n = sizeof(data) / sizeof(data[0]);
    
    printf("原数组：");
    printArray(data, n);
    
    printf("平均值：%.2f\\n", average(data, n));
    
    reverse(data, n);
    printf("反转后：");
    printArray(data, n);
    
    return 0;
}
</code></pre>

## 实战：字符串处理

<pre><code class="language-c">
#include <stdio.h>
#include <string.h>
#include <ctype.h>

// 统计单词数量
int countWords(const char *str) {
    int count = 0;
    int inWord = 0;
    
    while (*str) {
        if (*str == ' ' || *str == '\\t' || *str == '\\n') {
            inWord = 0;
        } else if (!inWord) {
            inWord = 1;
            count++;
        }
        str++;
    }
    return count;
}

// 字符串转大写
void toUpperCase(char *str) {
    while (*str) {
        *str = toupper(*str);
        str++;
    }
}

// 判断回文
int isPalindrome(const char *str) {
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        if (str[left] != str[right]) {
            return 0;  // 不是回文
        }
        left++;
        right--;
    }
    return 1;  // 是回文
}

int main() {
    char text[] = "Hello World C Programming";
    
    printf("原字符串：%s\\n", text);
    printf("单词数量：%d\\n", countWords(text));
    
    toUpperCase(text);
    printf("转大写：%s\\n", text);
    
    char word[] = "racecar";
    printf("\\"%s\\" 是回文？%s\\n", word, 
           isPalindrome(word) ? "是" : "否");
    
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. 数组是相同类型数据的集合，下标从 0 开始
2. 二维数组用于表示表格数据和矩阵
3. 字符串是以 \\0 结尾的字符数组
4. string.h 提供了 strlen、strcpy、strcmp 等常用函数
5. 数组传递给函数时传递的是地址，需要额外传递长度
6. 使用 toupper、isalpha 等函数处理字符

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch05')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第5章：函数详解</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch07')">
        <div class="btn-label">下一章</div>
        <div>第7章：指针深入 &#8594;</div>
    </div>
</div>`;

chapters['ch07'] = `# 第7章：指针深入

<div class="chapter-meta">
    <span class="tag tag-advanced">高级</span>
    <span>&#9201; 预计学习时间：6小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>理解指针的概念和内存地址</li>
        <li>掌握指针的声明、初始化和使用</li>
        <li>理解指针与数组的关系</li>
        <li>掌握指针运算</li>
        <li>学会动态内存分配（malloc、free）</li>
        <li>理解指针作为函数参数的用法</li>
        <li>了解常见的指针错误和防范方法</li>
    </ul>
</div>

## 什么是指针？

指针是一个变量，它存储的不是普通的数据值，而是另一个变量的**内存地址**。通过指针，我们可以间接访问和操作内存中的数据。

### 内存地址的概念

每个变量在内存中都有一个唯一的地址。\`&\` 运算符可以获取变量的地址：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int num = 42;
    double price = 9.99;
    char ch = 'A';
    
    printf("num 的值：%d\\n", num);
    printf("num 的地址：%p\\n", &num);
    
    printf("price 的值：%.2f\\n", price);
    printf("price 的地址：%p\\n", &price);
    
    printf("ch 的值：%c\\n", ch);
    printf("ch 的地址：%p\\n", &ch);
    
    return 0;
}
</code></pre>

## 指针的声明与使用

\`\`\`
类型 *指针变量名;
\`\`\`

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int num = 100;
    
    // 声明指针并初始化
    int *ptr = &num;  // ptr 指向 num 的地址
    
    // 通过指针访问值（解引用）
    printf("num 的值：%d\\n", num);          // 直接访问：100
    printf("通过指针访问：%d\\n", *ptr);     // 间接访问：100
    printf("num 的地址：%p\\n", &num);
    printf("ptr 存储的地址：%p\\n", ptr);
    printf("ptr 自身的地址：%p\\n", &ptr);
    
    // 通过指针修改值
    *ptr = 200;
    printf("修改后 num = %d\\n", num);  // 200
    
    return 0;
}
</code></pre>

### 指针操作总结

| 操作 | 符号 | 含义 |
|------|------|------|
| \`&变量\` | \`&\` | 取地址：获取变量的内存地址 |
| \`*指针\` | \`*\` | 解引用：通过地址访问对应内存的值 |
| \`int *p\` | \`*\` | 声明：声明一个指向 int 的指针 |

<div class="tip-box">
    <h4>指针的大小</h4>
    <p>不管指针指向什么类型，指针本身的大小是固定的：在 32 位系统中为 4 字节，在 64 位系统中为 8 字节。可以用 <code>sizeof(int *)</code> 验证。</p>
</div>

## 指针与数组

数组名本质上是一个指向数组首元素的常量指针：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;  // 数组名就是首元素地址
    
    // 三种等价的访问方式
    printf("arr[0] = %d\\n", arr[0]);
    printf("*ptr   = %d\\n", *ptr);
    printf("*(arr) = %d\\n", *arr);
    
    // 指针遍历数组
    printf("数组元素：");
    for (int i = 0; i < 5; i++) {
        printf("%d ", *(ptr + i));  // 等价于 ptr[i]
    }
    printf("\\n");
    
    // 指针移动遍历
    printf("指针遍历：");
    for (int *p = arr; p < arr + 5; p++) {
        printf("%d ", *p);
    }
    printf("\\n");
    
    return 0;
}
</code></pre>

### 指针运算

| 运算 | 说明 | 示例 |
|------|------|------|
| \`p + n\` | 前进 n 个元素 | \`ptr + 2\` 指向第 3 个元素 |
| \`p - n\` | 后退 n 个元素 | \`ptr - 1\` 指向前一个元素 |
| \`p++\` | 指向下一个元素 | \`ptr++\` |
| \`p--\` | 指向上一个元素 | \`ptr--\` |
| \`p1 - p2\` | 两个指针的距离 | 返回元素个数 |
| \`p1 == p2\` | 判断是否指向同一位置 | 比较地址 |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *p1 = &arr[1];  // 指向 20
    int *p2 = &arr[4];  // 指向 50
    
    printf("p1 指向：%d\\n", *p1);      // 20
    printf("p2 指向：%d\\n", *p2);      // 50
    printf("p2 - p1 = %ld\\n", p2 - p1); // 3（相隔3个元素）
    
    // p1 + 2 指向 arr[3]
    printf("*(p1 + 2) = %d\\n", *(p1 + 2));  // 40
    
    return 0;
}
</code></pre>

## 指针与函数

### 通过指针实现真正的交换函数

<pre><code class="language-c">
#include <stdio.h>

// 通过指针实现交换
void swap(int *a, int *b) {
    int temp = *a;  // 取出 a 指向的值
    *a = *b;        // 将 b 的值放入 a 指向的位置
    *b = temp;      // 将 temp 放入 b 指向的位置
}

// 通过指针返回多个值
void getMinMax(int arr[], int n, int *min, int *max) {
    *min = *max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *min) *min = arr[i];
        if (arr[i] > *max) *max = arr[i];
    }
}

int main() {
    int x = 10, y = 20;
    printf("交换前：x=%d, y=%d\\n", x, y);
    
    swap(&x, &y);  // 传入地址
    printf("交换后：x=%d, y=%d\\n", x, y);
    
    int data[] = {3, 7, 1, 9, 4};
    int min, max;
    getMinMax(data, 5, &min, &max);
    printf("最小值：%d，最大值：%d\\n", min, max);
    
    return 0;
}
</code></pre>

## 动态内存分配

当程序运行时才能确定需要多少内存时，使用动态内存分配：

| 函数 | 功能 | 语法 |
|------|------|------|
| \`malloc\` | 分配指定字节的内存 | \`malloc(size)\` |
| \`calloc\` | 分配并初始化为0 | \`calloc(n, size)\` |
| \`realloc\` | 重新调整已分配内存的大小 | \`realloc(ptr, newSize)\` |
| \`free\` | 释放动态分配的内存 | \`free(ptr)\` |

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    printf("请输入数组大小：");
    scanf("%d", &n);
    
    // 动态分配数组
    int *arr = (int *)malloc(n * sizeof(int));
    if (arr == NULL) {
        printf("内存分配失败！\\n");
        return 1;
    }
    
    // 使用动态数组
    printf("请输入 %d 个整数：\\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    // 计算总和
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    printf("总和：%d，平均值：%.2f\\n", sum, (double)sum / n);
    
    // 释放内存
    free(arr);
    arr = NULL;  // 避免悬空指针
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>内存管理三原则</h4>
    <p>1. <strong>分配后检查</strong>：malloc 返回 NULL 表示失败，必须检查<br>
    2. <strong>使用后释放</strong>：malloc 分配的内存必须用 free 释放<br>
    3. <strong>释放后置空</strong>：free 后将指针设为 NULL，避免悬空指针</p>
</div>

## 常见指针错误

| 错误类型 | 说明 | 示例 |
|----------|------|------|
| 悬空指针 | 指向已释放的内存 | \`free(p); *p = 10;\` |
| 空指针解引用 | 访问 NULL 指针 | \`int *p = NULL; *p = 5;\` |
| 内存泄漏 | 分配后未释放 | \`malloc 后忘记 free\` |
| 野指针 | 未初始化的指针 | \`int *p; *p = 10;\` |
| 数组越界 | 超出分配的内存范围 | \`int *p = malloc(5); p[10] = 1;\` |

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

int main() {
    // 正确的动态内存使用模式
    int *ptr = (int *)malloc(sizeof(int));
    
    if (ptr == NULL) {
        printf("内存分配失败\\n");
        return 1;
    }
    
    *ptr = 42;
    printf("值：%d\\n", *ptr);
    
    free(ptr);    // 释放内存
    ptr = NULL;   // 置空指针
    
    // 安全检查
    if (ptr == NULL) {
        printf("指针已释放，安全！\\n");
    }
    
    return 0;
}
</code></pre>

## 二级指针

指针的指针，存储的是指针变量的地址：

<pre><code class="language-c">
#include <stdio.h>

int main() {
    int num = 100;
    int *ptr = &num;      // 一级指针
    int **pptr = &ptr;    // 二级指针
    
    printf("num = %d\\n", num);          // 100
    printf("*ptr = %d\\n", *ptr);        // 100
    printf("**pptr = %d\\n", **pptr);    // 100
    
    // 通过二级指针修改值
    **pptr = 200;
    printf("修改后 num = %d\\n", num);   // 200
    
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. 指针存储的是内存地址，通过 & 取地址和 * 解引用操作
2. 指针与数组密切相关，数组名是首元素的常量指针
3. 指针可以进行加减运算，移动指向的元素
4. 通过指针参数可以在函数中修改外部变量
5. 使用 malloc/free 进行动态内存分配和释放
6. 必须小心处理悬空指针、野指针和内存泄漏

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch06')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第6章：数组与字符串</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch08')">
        <div class="btn-label">下一章</div>
        <div>第8章：结构体与联合体 &#8594;</div>
    </div>
</div>`;

chapters['ch08'] = `# 第8章：结构体与联合体

<div class="chapter-meta">
    <span class="tag tag-intermediate">进阶</span>
    <span>&#9201; 预计学习时间：4小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>掌握结构体的定义和使用</li>
        <li>理解结构体指针和箭头运算符</li>
        <li>学会将结构体作为函数参数传递</li>
        <li>了解联合体和枚举的用途</li>
        <li>掌握 typedef 的使用</li>
    </ul>
</div>

## 什么是结构体？

结构体（struct）允许我们将不同类型的数据组合在一起，形成一个新的自定义数据类型。比如一个学生信息包含姓名、年龄、成绩等不同类型的数据。

<pre><code class="language-c">
#include <stdio.h>
#include <string.h>

// 定义结构体类型
struct Student {
    char name[50];
    int age;
    float score;
};

int main() {
    // 声明并初始化结构体变量
    struct Student stu1 = {"张三", 20, 89.5};
    
    // 访问成员（使用 . 运算符）
    printf("姓名：%s\\n", stu1.name);
    printf("年龄：%d\\n", stu1.age);
    printf("成绩：%.1f\\n", stu1.score);
    
    // 修改成员
    stu1.age = 21;
    strcpy(stu1.name, "李四");
    stu1.score = 95.0;
    
    printf("\\n修改后：\\n");
    printf("姓名：%s，年龄：%d，成绩：%.1f\\n",
           stu1.name, stu1.age, stu1.score);
    
    return 0;
}
</code></pre>

## 结构体的多种初始化方式

<pre><code class="language-c">
#include <stdio.h>

struct Point {
    int x;
    int y;
};

int main() {
    // 方式1：声明时初始化
    struct Point p1 = {10, 20};
    
    // 方式2：指定成员初始化（C99）
    struct Point p2 = {.y = 30, .x = 40};
    
    // 方式3：先声明后赋值
    struct Point p3;
    p3.x = 50;
    p3.y = 60;
    
    // 方式4：整体赋值（只能在声明时）
    struct Point p4 = p1;  // 复制 p1 的值
    
    printf("p1: (%d, %d)\\n", p1.x, p1.y);
    printf("p2: (%d, %d)\\n", p2.x, p2.y);
    printf("p3: (%d, %d)\\n", p3.x, p3.y);
    printf("p4: (%d, %d)\\n", p4.x, p4.y);
    
    return 0;
}
</code></pre>

## 结构体数组

<pre><code class="language-c">
#include <stdio.h>

struct Student {
    int id;
    char name[50];
    float score;
};

int main() {
    struct Student class1[3] = {
        {1, "张三", 89.5},
        {2, "李四", 92.0},
        {3, "王五", 78.5}
    };
    
    // 遍历结构体数组
    printf("学生成绩表：\\n");
    printf("%-6s %-10s %s\\n", "学号", "姓名", "成绩");
    printf("------------------------\\n");
    
    float sum = 0;
    for (int i = 0; i < 3; i++) {
        printf("%-6d %-10s %.1f\\n",
               class1[i].id, class1[i].name, class1[i].score);
        sum += class1[i].score;
    }
    
    printf("------------------------\\n");
    printf("平均分：%.1f\\n", sum / 3);
    
    return 0;
}
</code></pre>

## 结构体指针

使用指针访问结构体成员时，使用箭头运算符 \`->\`：

<pre><code class="language-c">
#include <stdio.h>

struct Rectangle {
    float width;
    float height;
};

float getArea(struct Rectangle *rect) {
    return rect->width * rect->height;  // 等价于 (*rect).width
}

void scaleRect(struct Rectangle *rect, float factor) {
    rect->width *= factor;
    rect->height *= factor;
}

int main() {
    struct Rectangle rect = {5.0, 3.0};
    
    printf("面积：%.2f\\n", getArea(&rect));
    
    scaleRect(&rect, 2.0);
    printf("放大后：宽=%.1f, 高=%.1f\\n", rect.width, rect.height);
    printf("新面积：%.2f\\n", getArea(&rect));
    
    return 0;
}
</code></pre>

<div class="info-box">
    <h4>. 运算符 vs -> 运算符</h4>
    <p>使用结构体变量时用 <code>.</code> 运算符访问成员：<code>student.name</code><br>
    使用结构体指针时用 <code>-></code> 运算符访问成员：<code>ptr->name</code><br>
    <code>ptr->name</code> 等价于 <code>(*ptr).name</code></p>
</div>

## 嵌套结构体

<pre><code class="language-c">
#include <stdio.h>

struct Date {
    int year;
    int month;
    int day;
};

struct Employee {
    int id;
    char name[50];
    struct Date birthday;     // 嵌套结构体
    struct Date hireDate;
};

int main() {
    struct Employee emp = {
        1001, "张三",
        {1995, 6, 15},       // 生日
        {2020, 3, 1}         // 入职日期
    };
    
    printf("员工：%s\\n", emp.name);
    printf("生日：%d年%d月%d日\\n",
           emp.birthday.year, emp.birthday.month, emp.birthday.day);
    printf("入职：%d年%d月%d日\\n",
           emp.hireDate.year, emp.hireDate.month, emp.hireDate.day);
    
    return 0;
}
</code></pre>

## 联合体（union）

联合体的所有成员共享同一块内存空间，同一时间只能存储一个成员的值：

<pre><code class="language-c">
#include <stdio.h>

union Data {
    int i;
    float f;
    char str[20];
};

int main() {
    union Data data;
    
    data.i = 42;
    printf("data.i = %d\\n", data.i);  // 42
    
    data.f = 3.14;
    printf("data.f = %f\\n", data.f);  // 3.14
    printf("data.i = %d\\n", data.i);  // 被覆盖，值不确定！
    
    printf("union 大小：%zu\\n", sizeof(union Data));  // 20（最大成员的大小）
    
    return 0;
}
</code></pre>

### 结构体 vs 联合体

| 特性 | 结构体 (struct) | 联合体 (union) |
|------|-----------------|----------------|
| 内存 | 各成员独立存储 | 所有成员共享内存 |
| 大小 | 所有成员大小之和（含对齐） | 最大成员的大小 |
| 使用 | 同时使用所有成员 | 同一时间只用一个成员 |
| 场景 | 存储完整信息 | 节省内存或类型转换 |

## 枚举（enum）

枚举用于定义一组命名的整数常量：

<pre><code class="language-c">
#include <stdio.h>

enum Color { RED, GREEN, BLUE };           // 0, 1, 2
enum Weekday { MON=1, TUE, WED, THU, FRI, SAT, SUN };

enum Direction {
    UP    = 0,
    DOWN  = 1,
    LEFT  = 2,
    RIGHT = 3
};

int main() {
    enum Color favorite = BLUE;
    printf("favorite = %d\\n", favorite);  // 2
    
    enum Weekday today = WED;
    switch (today) {
        case MON: printf("星期一\\n"); break;
        case TUE: printf("星期二\\n"); break;
        case WED: printf("星期三\\n"); break;
        default: printf("其他\\n");
    }
    
    return 0;
}
</code></pre>

## typedef

\`typedef\` 用于为已有的类型创建别名，简化代码：

<pre><code class="language-c">
#include <stdio.h>

// 为基本类型起别名
typedef unsigned int uint;
typedef unsigned char byte;

// 为结构体起别名（最常用）
typedef struct {
    int x;
    int y;
} Point;

typedef struct {
    char name[50];
    int age;
    float score;
} Student;

int main() {
    // 使用 typedef 后不需要写 struct 关键字
    Point p = {10, 20};
    Student s = {"张三", 20, 89.5};
    
    uint count = 100;
    byte flag = 1;
    
    printf("Point: (%d, %d)\\n", p.x, p.y);
    printf("Student: %s, %d岁, %.1f分\\n", s.name, s.age, s.score);
    printf("count = %u, flag = %d\\n", count, flag);
    
    return 0;
}
</code></pre>

## 实战：学生成绩管理

<pre><code class="language-c">
#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[50];
    float scores[3];  // 三科成绩
    float average;
} Student;

void calcAverage(Student *s) {
    float sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += s->scores[i];
    }
    s->average = sum / 3;
}

void printStudent(const Student *s) {
    printf("%-6d %-10s %6.1f %6.1f %6.1f  平均：%6.1f\\n",
           s->id, s->name,
           s->scores[0], s->scores[1], s->scores[2],
           s->average);
}

int main() {
    Student students[3] = {
        {1, "张三", {85, 90, 78}, 0},
        {2, "李四", {92, 88, 95}, 0},
        {3, "王五", {78, 82, 80}, 0}
    };
    
    // 计算平均分
    for (int i = 0; i < 3; i++) {
        calcAverage(&students[i]);
    }
    
    // 输出成绩表
    printf("%-6s %-10s %6s %6s %6s  %s\\n",
           "学号", "姓名", "语文", "数学", "英语", "平均");
    printf("------------------------------------------------\\n");
    
    for (int i = 0; i < 3; i++) {
        printStudent(&students[i]);
    }
    
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. 结构体用于组合不同类型的数据
2. 使用 . 运算符访问结构体成员，使用 -> 访问指针成员
3. 结构体数组可以存储多个结构体数据
4. 联合体的成员共享内存，同一时间只有一个有效
5. 枚举用于定义命名的整数常量
6. typedef 用于创建类型别名，简化代码

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch07')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第7章：指针深入</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch09')">
        <div class="btn-label">下一章</div>
        <div>第9章：文件操作 &#8594;</div>
    </div>
</div>`;

chapters['ch09'] = `# 第9章：文件操作

<div class="chapter-meta">
    <span class="tag tag-advanced">高级</span>
    <span>&#9201; 预计学习时间：4小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>理解文件操作的基本概念</li>
        <li>掌握文件的打开、关闭操作</li>
        <li>学会读写文本文件和二进制文件</li>
        <li>掌握文件定位函数的使用</li>
        <li>能够实现数据的持久化存储</li>
    </ul>
</div>

## 文件操作基础

文件操作的基本步骤：打开 → 读写 → 关闭。

C 语言使用 \`FILE\` 结构体指针来操作文件：

| 函数 | 功能 |
|------|------|
| \`fopen\` | 打开文件 |
| \`fclose\` | 关闭文件 |
| \`fgetc\` / \`fgets\` | 读取字符/行 |
| \`fputc\` / \`fputs\` | 写入字符/行 |
| \`fprintf\` / \`fscanf\` | 格式化写入/读取 |
| \`fread\` / \`fwrite\` | 二进制读写 |
| \`fseek\` / \`ftell\` / \`rewind\` | 文件定位 |

### fopen 的打开模式

| 模式 | 含义 | 文件不存在时 | 文件存在时 |
|------|------|-------------|-----------|
| \`"r"\` | 只读 | 打开失败 | 从头读 |
| \`"w"\` | 只写 | 创建新文件 | 清空内容 |
| \`"a"\` | 追加 | 创建新文件 | 在末尾写 |
| \`"r+"\` | 读写 | 打开失败 | 从头读写 |
| \`"w+"\` | 读写 | 创建新文件 | 清空内容 |
| \`"a+"\` | 读写追加 | 创建新文件 | 读从头，写在末尾 |

<div class="warning-box">
    <h4>始终检查 fopen 的返回值</h4>
    <p><code>fopen</code> 在打开失败时返回 <code>NULL</code>。常见的失败原因包括：文件不存在（读模式）、权限不足、磁盘已满等。务必检查返回值。</p>
</div>

## 文本文件写入

<pre><code class="language-c">
#include <stdio.h>

int main() {
    FILE *fp = fopen("output.txt", "w");
    
    if (fp == NULL) {
        printf("无法打开文件！\\n");
        return 1;
    }
    
    // fputc - 写入单个字符
    fputc('H', fp);
    fputc('i', fp);
    fputc('\\n', fp);
    
    // fputs - 写入字符串
    fputs("Hello, File!\\n", fp);
    fputs("这是第二行\\n", fp);
    
    // fprintf - 格式化写入
    int age = 25;
    float score = 95.5;
    fprintf(fp, "年龄：%d，成绩：%.1f\\n", age, score);
    
    fclose(fp);
    printf("文件写入成功！\\n");
    
    return 0;
}
</code></pre>

## 文本文件读取

<pre><code class="language-c">
#include <stdio.h>

int main() {
    FILE *fp = fopen("output.txt", "r");
    
    if (fp == NULL) {
        printf("无法打开文件！\\n");
        return 1;
    }
    
    // fgetc - 逐字符读取
    printf("=== 逐字符读取 ===\\n");
    int ch;
    while ((ch = fgetc(fp)) != EOF) {
        putchar(ch);
    }
    
    // 重新定位到文件开头
    rewind(fp);
    
    // fgets - 逐行读取
    printf("\\n=== 逐行读取 ===\\n");
    char line[256];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("读取：%s", line);
    }
    
    fclose(fp);
    
    return 0;
}
</code></pre>

## 格式化文件读写

<pre><code class="language-c">
#include <stdio.h>

typedef struct {
    char name[50];
    int age;
    float score;
} Student;

int main() {
    // 写入学生数据
    FILE *fp = fopen("students.txt", "w");
    if (fp == NULL) return 1;
    
    Student students[3] = {
        {"张三", 20, 89.5},
        {"李四", 21, 92.0},
        {"王五", 19, 78.5}
    };
    
    for (int i = 0; i < 3; i++) {
        fprintf(fp, "%s %d %.1f\\n",
                students[i].name, students[i].age, students[i].score);
    }
    fclose(fp);
    
    // 读取学生数据
    fp = fopen("students.txt", "r");
    if (fp == NULL) return 1;
    
    Student loaded[3];
    printf("从文件读取的学生数据：\\n");
    for (int i = 0; i < 3; i++) {
        fscanf(fp, "%49s %d %f",
               loaded[i].name, &loaded[i].age, &loaded[i].score);
        printf("%s %d %.1f\\n",
               loaded[i].name, loaded[i].age, loaded[i].score);
    }
    
    fclose(fp);
    return 0;
}
</code></pre>

## 二进制文件读写

二进制文件适合存储结构体等复杂数据，效率更高：

<pre><code class="language-c">
#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[50];
    float score;
} Student;

int main() {
    // 写入二进制文件
    FILE *fp = fopen("students.dat", "wb");
    if (fp == NULL) return 1;
    
    Student stu = {1, "张三", 89.5};
    fwrite(&stu, sizeof(Student), 1, fp);
    
    stu.id = 2;
    strcpy(stu.name, "李四");
    stu.score = 92.0;
    fwrite(&stu, sizeof(Student), 1, fp);
    
    fclose(fp);
    
    // 读取二进制文件
    fp = fopen("students.dat", "rb");
    if (fp == NULL) return 1;
    
    Student loaded;
    while (fread(&loaded, sizeof(Student), 1, fp) == 1) {
        printf("ID: %d, 姓名: %s, 成绩: %.1f\\n",
               loaded.id, loaded.name, loaded.score);
    }
    
    fclose(fp);
    return 0;
}
</code></pre>

<div class="info-box">
    <h4>fread 和 fwrite 的参数</h4>
    <p><code>fread(buffer, size, count, fp)</code><br>
    - buffer：数据存储的地址<br>
    - size：每个元素的大小（字节）<br>
    - count：元素个数<br>
    - fp：文件指针<br>
    返回实际读取的元素个数。</p>
</div>

## 文件定位

| 函数 | 功能 |
|------|------|
| \`ftell(fp)\` | 返回当前文件位置（字节数） |
| \`fseek(fp, offset, origin)\` | 移动文件位置 |
| \`rewind(fp)\` | 回到文件开头 |

\`fseek\` 的 \`origin\` 参数：

| 常量 | 值 | 含义 |
|------|------|------|
| \`SEEK_SET\` | 0 | 文件开头 |
| \`SEEK_CUR\` | 1 | 当前位置 |
| \`SEEK_END\` | 2 | 文件末尾 |

<pre><code class="language-c">
#include <stdio.h>

int main() {
    FILE *fp = fopen("test.txt", "w+");
    if (fp == NULL) return 1;
    
    fputs("ABCDEFGHIJ", fp);  // 写入10个字符
    
    // 获取文件大小
    fseek(fp, 0, SEEK_END);
    long size = ftell(fp);
    printf("文件大小：%ld 字节\\n", size);
    
    // 移动到第5个字符
    fseek(fp, 4, SEEK_SET);
    int ch = fgetc(fp);
    printf("第5个字符：%c\\n", ch);  // E
    
    // 从当前位置后退2个
    fseek(fp, -2, SEEK_CUR);
    ch = fgetc(fp);
    printf("当前位置：%c\\n", ch);  // D
    
    fclose(fp);
    return 0;
}
</code></pre>

## 实战：简易通讯录

<pre><code class="language-c">
#include <stdio.h>
#include <string.h>

typedef struct {
    char name[50];
    char phone[20];
} Contact;

void saveContacts(Contact contacts[], int n, const char *filename) {
    FILE *fp = fopen(filename, "wb");
    if (fp == NULL) {
        printf("保存失败！\\n");
        return;
    }
    fwrite(&n, sizeof(int), 1, fp);
    fwrite(contacts, sizeof(Contact), n, fp);
    fclose(fp);
    printf("已保存 %d 条联系人\\n", n);
}

int loadContacts(Contact contacts[], const char *filename) {
    FILE *fp = fopen(filename, "rb");
    if (fp == NULL) return 0;
    
    int n;
    fread(&n, sizeof(int), 1, fp);
    fread(contacts, sizeof(Contact), n, fp);
    fclose(fp);
    return n;
}

int main() {
    Contact contacts[100] = {
        {"张三", "13800138001"},
        {"李四", "13900139002"},
        {"王五", "13700137003"}
    };
    int count = 3;
    
    saveContacts(contacts, count, "contacts.dat");
    
    Contact loaded[100];
    int n = loadContacts(loaded, "contacts.dat");
    
    printf("\\n加载的联系人：\\n");
    for (int i = 0; i < n; i++) {
        printf("%s: %s\\n", loaded[i].name, loaded[i].phone);
    }
    
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. 文件操作三步骤：打开（fopen）、读写、关闭（fclose）
2. 文本文件使用 fprintf/fscanf 进行格式化读写
3. 二进制文件使用 fread/fwrite 进行高效读写
4. 使用 fseek/ftell/rewind 进行文件定位
5. 始终检查 fopen 的返回值，处理文件打开失败的情况

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch08')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第8章：结构体与联合体</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch10')">
        <div class="btn-label">下一章</div>
        <div>第10章：内存管理与预处理器 &#8594;</div>
    </div>
</div>`;

chapters['ch10'] = `# 第10章：内存管理与预处理器

<div class="chapter-meta">
    <span class="tag tag-advanced">高级</span>
    <span>&#9201; 预计学习时间：4小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>理解 C 程序的内存布局</li>
        <li>掌握动态内存分配函数的使用</li>
        <li>了解内存泄漏的原因和预防</li>
        <li>掌握宏定义的使用方法</li>
        <li>理解条件编译的作用</li>
    </ul>
</div>

## C 程序的内存布局

一个 C 程序在内存中分为以下几个区域：

| 区域 | 存储内容 | 特点 |
|------|----------|------|
| **代码段** | 程序的机器指令 | 只读 |
| **数据段** | 全局变量、静态变量 | 程序启动时分配 |
| **堆（Heap）** | 动态分配的内存 | 手动管理（malloc/free） |
| **栈（Stack）** | 局部变量、函数参数 | 自动管理 |

<pre><code class="language-c">
#include <stdio.h>

int globalVar = 100;           // 数据段
static int staticVar = 200;   // 数据段

int main() {
    int localVar = 300;        // 栈
    static int localStatic = 400;  // 数据段
    int *ptr = (int *)malloc(sizeof(int));  // 堆
    
    printf("全局变量地址：%p\\n", &globalVar);
    printf("静态变量地址：%p\\n", &staticVar);
    printf("局部变量地址：%p\\n", &localVar);
    printf("动态内存地址：%p\\n", ptr);
    
    free(ptr);
    return 0;
}
</code></pre>

## 动态内存分配

### malloc - 分配内存

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    printf("请输入学生人数：");
    scanf("%d", &n);
    
    // 分配 n 个 int 大小的内存
    int *scores = (int *)malloc(n * sizeof(int));
    
    if (scores == NULL) {
        printf("内存分配失败！\\n");
        return 1;
    }
    
    // 使用动态数组
    printf("请输入 %d 个成绩：\\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &scores[i]);
    }
    
    // 计算平均分
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += scores[i];
    }
    printf("平均分：%.2f\\n", (double)sum / n);
    
    free(scores);
    return 0;
}
</code></pre>

### calloc - 分配并初始化为 0

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

int main() {
    // calloc 分配的内存自动初始化为 0
    int *arr = (int *)calloc(5, sizeof(int));
    
    if (arr == NULL) return 1;
    
    printf("calloc 初始化后：");
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr[i]);  // 全是 0
    }
    printf("\\n");
    
    free(arr);
    return 0;
}
</code></pre>

### realloc - 调整内存大小

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

int main() {
    int capacity = 2;
    int size = 0;
    int *arr = (int *)malloc(capacity * sizeof(int));
    
    if (arr == NULL) return 1;
    
    // 动态扩展数组
    int num;
    printf("输入整数（-1结束）：\\n");
    while (scanf("%d", &num) == 1 && num != -1) {
        if (size >= capacity) {
            capacity *= 2;  // 容量翻倍
            int *temp = (int *)realloc(arr, capacity * sizeof(int));
            if (temp == NULL) {
                printf("内存扩展失败！\\n");
                free(arr);
                return 1;
            }
            arr = temp;
            printf("容量扩展到 %d\\n", capacity);
        }
        arr[size++] = num;
    }
    
    printf("输入了 %d 个数：", size);
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    free(arr);
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>realloc 的注意事项</h4>
    <p><code>realloc</code> 可能会将数据移动到新的内存位置，因此不要直接 <code>arr = realloc(arr, size)</code>，应该用临时变量接收返回值。如果 realloc 失败返回 NULL，原内存不会被释放。</p>
</div>

## 内存泄漏

内存泄漏是指分配了内存但忘记释放，导致程序占用的内存越来越多。

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

// 内存泄漏示例
void leakyFunction() {
    int *data = (int *)malloc(100 * sizeof(int));
    // 忘记 free(data)！
    // 函数结束后，data 指针消失，但内存未释放
}

// 正确做法
void correctFunction() {
    int *data = (int *)malloc(100 * sizeof(int));
    if (data == NULL) return;
    
    // 使用 data...
    
    free(data);    // 释放内存
    data = NULL;   // 置空指针
}

int main() {
    for (int i = 0; i < 1000; i++) {
        leakyFunction();  // 每次调用泄漏 400 字节
    }
    printf("程序结束\\n");
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>防止内存泄漏的原则</h4>
    <ul>
        <li>谁分配谁释放：malloc 和 free 要配对使用</li>
        <li>释放后置空：free 后将指针设为 NULL</li>
        <li>注意函数出口：确保所有路径都有 free</li>
        <li>使用工具检测：如 Valgrind、VS2026 的内存诊断工具</li>
    </ul>
</div>

## 预处理器

预处理器在编译之前处理代码中的预处理指令。

### #define 宏定义

<pre><code class="language-c">
#include <stdio.h>

// 对象宏（常量）
#define PI 3.14159
#define MAX_SIZE 100
#define DEBUG 1

// 函数宏
#define SQUARE(x) ((x) * (x))
#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define MIN(a, b) ((a) < (b) ? (a) : (b))
#define ABS(x) ((x) >= 0 ? (x) : -(x))

// 多行宏（用 \\ 续行）
#define PRINT_ARRAY(arr, n) do { \\
    printf("[ "); \\
    for (int i = 0; i < (n); i++) { \\
        printf("%d ", (arr)[i]); \\
    } \\
    printf("]\\n"); \\
} while(0)

int main() {
    printf("PI = %f\\n", PI);
    printf("5 的平方：%d\\n", SQUARE(5));
    printf("最大值：%d\\n", MAX(10, 20));
    printf("绝对值：%d\\n", ABS(-42));
    
    int data[] = {1, 2, 3, 4, 5};
    PRINT_ARRAY(data, 5);
    
    return 0;
}
</code></pre>

<div class="warning-box">
    <h4>宏定义的陷阱</h4>
    <p>宏定义是简单的文本替换，没有类型检查。常见陷阱：<br>
    1. 不加括号：<code>#define SQUARE(x) x*x</code>，调用 <code>SQUARE(1+2)</code> 会变成 <code>1+2*1+2=5</code>（应该是 9）<br>
    2. 副作用：<code>MAX(i++, j)</code> 中 i 可能被自增两次<br>
    3. 解决方案：给宏的参数和整体都加上括号</p>
</div>

### 条件编译

<pre><code class="language-c">
#include <stdio.h>

#define PLATFORM_WINDOWS 1
#define PLATFORM_LINUX 2
#define PLATFORM PLATFORM_LINUX

#define DEBUG

int main() {
    // 根据平台编译不同代码
    #if PLATFORM == PLATFORM_WINDOWS
        printf("运行在 Windows 上\\n");
    #elif PLATFORM == PLATFORM_LINUX
        printf("运行在 Linux 上\\n");
    #else
        printf("未知平台\\n");
    #endif
    
    // 调试宏
    #ifdef DEBUG
        printf("[DEBUG] 变量 x = %d\\n", 42);
    #endif
    
    printf("程序正常运行\\n");
    
    return 0;
}
</code></pre>

### 头文件保护

防止头文件被多次包含：

<pre><code class="language-c">
// student.h
#ifndef STUDENT_H    // 如果没有定义 STUDENT_H
#define STUDENT_H    // 就定义它

typedef struct {
    char name[50];
    int age;
    float score;
} Student;

void printStudent(const Student *s);

#endif  // STUDENT_H
</code></pre>

### 预定义宏

| 宏 | 含义 | 示例值 |
|----|------|--------|
| \`__FILE__\` | 当前文件名 | \`"main.c"\` |
| \`__LINE__\` | 当前行号 | \`42\` |
| \`__DATE__\` | 编译日期 | \`"May 31 2026"\` |
| \`__TIME__\` | 编译时间 | \`"14:30:00"\` |
| \`__func__\` | 当前函数名 | \`"main"\` |
| \`__STDC__\` | 是否符合 C 标准 | \`1\` |

<pre><code class="language-c">
#include <stdio.h>

// 调试日志宏
#define LOG(msg) printf("[%s:%d %s] %s\\n", \\
    __FILE__, __LINE__, __func__, msg)

#define LOG_VAR(var) printf("[%s:%d] %s = %d\\n", \\
    __FILE__, __LINE__, #var, var)

int main() {
    LOG("程序启动");
    
    int x = 42;
    LOG_VAR(x);
    
    LOG("程序结束");
    return 0;
}
</code></pre>

## 本章小结

在本章中，我们学习了：

1. C 程序内存分为代码段、数据段、堆和栈
2. malloc 分配内存，calloc 分配并初始化为 0，realloc 调整大小
3. free 释放内存，释放后应将指针置为 NULL
4. 内存泄漏是常见错误，要注意 malloc/free 配对使用
5. #define 可以定义常量和函数宏，注意加括号
6. 条件编译用于跨平台开发和调试
7. 头文件保护防止重复包含

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch09')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第9章：文件操作</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch11')">
        <div class="btn-label">下一章</div>
        <div>第11章：调试技巧与最佳实践 &#8594;</div>
    </div>
</div>`;

chapters['ch11'] = `# 第11章：调试技巧与最佳实践

<div class="chapter-meta">
    <span class="tag tag-intermediate">进阶</span>
    <span>&#9201; 预计学习时间：3小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>了解常见的错误类型和排查方法</li>
        <li>掌握 VS2026 的断点调试技巧</li>
        <li>学会使用监视窗口、调用堆栈等调试工具</li>
        <li>了解代码规范和最佳实践</li>
        <li>学会使用 assert 进行调试</li>
    </ul>
</div>

## 常见错误类型

### 1. 语法错误

编译时就能发现的错误，通常是因为拼写错误或语法不对：

<pre><code class="language-c">
// 错误示例
#include <stdio.h>

int main() {
    int a = 10        // 错误：缺少分号
    if (a = 5) {      // 警告：应为 == 
        printf("a is 5\\n");
    }
    printf("%d\\n", a)  // 错误：缺少分号
    return 0;
}
</code></pre>

### 2. 运行时错误

程序能编译通过，但运行时崩溃：

| 错误 | 原因 | 解决方法 |
|------|------|----------|
| 段错误 (Segmentation Fault) | 访问非法内存 | 检查指针和数组越界 |
| 除零错误 | 除以 0 | 添加分母检查 |
| 栈溢出 | 递归太深或局部变量太大 | 优化递归或使用堆 |
| 缓冲区溢出 | 数组越界写入 | 检查数组边界 |

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>

int main() {
    // 段错误示例
    int *p = NULL;
    // *p = 42;  // 错误！访问空指针
    
    // 正确做法
    p = (int *)malloc(sizeof(int));
    if (p != NULL) {
        *p = 42;
        printf("*p = %d\\n", *p);
        free(p);
    }
    
    // 除零检查
    int a = 10, b = 0;
    if (b != 0) {
        printf("a / b = %d\\n", a / b);
    } else {
        printf("错误：除数不能为零！\\n");
    }
    
    return 0;
}
</code></pre>

### 3. 逻辑错误

程序能运行且不崩溃，但结果不正确。这是最难发现的错误类型。

<pre><code class="language-c">
// 逻辑错误示例：计算平均值
#include <stdio.h>

int main() {
    int scores[] = {85, 90, 78, 92, 88};
    int n = 5;
    int sum = 0;
    
    // 错误：使用了 <= 而不是 <，导致数组越界
    // for (int i = 0; i <= n; i++) {
    
    // 正确：
    for (int i = 0; i < n; i++) {
        sum += scores[i];
    }
    
    printf("平均分：%.1f\\n", (double)sum / n);
    return 0;
}
</code></pre>

## VS2026 调试工具

### 设置断点 (F9)

在代码行号左侧点击，或按 **F9** 设置断点。程序运行到断点时会暂停。

### 调试快捷键

| 快捷键 | 功能 | 说明 |
|--------|------|------|
| **F5** | 继续运行 | 运行到下一个断点 |
| **F9** | 切换断点 | 在当前行设置/取消断点 |
| **F10** | 逐过程 | 执行当前行，不进入函数内部 |
| **F11** | 逐语句 | 执行当前行，进入函数内部 |
| **Shift+F11** | 跳出 | 从当前函数中跳出 |
| **Ctrl+F10** | 运行到光标处 | 执行到光标所在行暂停 |

### 调试窗口

| 窗口 | 功能 |
|------|------|
| **自动窗口** | 显示当前行及附近的变量值 |
| **局部变量** | 显示当前函数中的局部变量 |
| **监视** | 自定义监视特定变量或表达式 |
| **调用堆栈** | 显示函数调用链 |
| **即时窗口** | 在调试时执行表达式 |

### 调试实战示例

<pre><code class="language-c">
#include <stdio.h>

// 查找数组中的最大值及其位置
void findMax(int arr[], int n, int *maxVal, int *maxIdx) {
    *maxVal = arr[0];  // 在此处设置断点
    *maxIdx = 0;
    
    for (int i = 1; i < n; i++) {  // 按 F10 逐过程
        if (arr[i] > *maxVal) {
            *maxVal = arr[i];  // 按 F11 查看变量变化
            *maxIdx = i;
        }
    }
}

int main() {
    int data[] = {3, 7, 1, 9, 4, 6, 2, 8, 5};
    int n = sizeof(data) / sizeof(data[0]);
    int maxVal, maxIdx;
    
    findMax(data, n, &maxVal, &maxIdx);  // F11 进入函数
    
    printf("最大值：%d，位置：%d\\n", maxVal, maxIdx);
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>调试技巧</h4>
    <ul>
        <li>在怀疑有问题的地方设置断点</li>
        <li>使用<strong>监视窗口</strong>跟踪关键变量的值</li>
        <li>使用<strong>调用堆栈</strong>了解函数调用关系</li>
        <li>使用<strong>条件断点</strong>：右键断点 → 条件，设置触发条件</li>
        <li>在即时窗口中输入表达式来测试</li>
    </ul>
</div>

## 条件断点

当循环次数很多，但只想在特定条件下暂停时：

1. 右键点击断点红点
2. 选择 **"条件"**
3. 输入条件表达式，例如 \`i == 50\` 或 \`score < 60\`

## 使用 assert 调试

\`assert\` 宏用于在调试阶段检查条件是否满足：

<pre><code class="language-c">
#include <stdio.h>
#include <assert.h>

// 使用 assert 验证函数前置条件
int divide(int a, int b) {
    assert(b != 0 && "除数不能为零！");
    return a / b;
}

// 使用 assert 验证数组索引
int getElement(int arr[], int n, int index) {
    assert(index >= 0 && index < n && "索引越界！");
    return arr[index];
}

int main() {
    printf("10 / 3 = %d\\n", divide(10, 3));
    
    int data[] = {1, 2, 3, 4, 5};
    printf("data[2] = %d\\n", getElement(data, 5, 2));
    
    // 以下会在调试模式下触发断言失败
    // printf("data[10] = %d\\n", getElement(data, 5, 10));
    
    return 0;
}
</code></pre>

<div class="info-box">
    <h4>assert 的使用场景</h4>
    <p><code>assert</code> 只在调试模式（未定义 NDEBUG）下有效。发布版本中可以通过 <code>#define NDEBUG</code> 禁用。因此 assert 不应该用于处理运行时错误（如文件打开失败），只用于开发阶段检查"不应该发生"的情况。</p>
</div>

## 代码规范建议

### 命名规范

| 元素 | 推荐风格 | 示例 |
|------|----------|------|
| 变量 | 小驼峰或下划线 | \`studentCount\` 或 \`student_count\` |
| 函数 | 小驼峰或下划线 | \`calculateAverage\` 或 \`calculate_average\` |
| 常量 | 大写+下划线 | \`MAX_SIZE\`、\`PI\` |
| 类型名 | 大驼峰 | \`Student\`、\`LinkedList\` |

### 代码格式

<pre><code class="language-c">
#include <stdio.h>

// 函数前加注释说明功能和参数
// 计算数组平均值
// arr: 整数数组
// n: 数组长度
// 返回: 平均值
double calculateAverage(int arr[], int n) {
    if (n <= 0) return 0.0;  // 边界检查
    
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }
    return (double)sum / n;
}

int main() {
    int scores[] = {85, 90, 78, 92, 88};
    int n = sizeof(scores) / sizeof(scores[0]);
    
    double avg = calculateAverage(scores, n);
    printf("平均分：%.1f\\n", avg);
    
    return 0;
}
</code></pre>

### 防御性编程

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// 安全的字符串复制
void safeCopy(char *dest, const char *src, size_t destSize) {
    if (dest == NULL || src == NULL || destSize == 0) {
        return;  // 参数检查
    }
    strncpy(dest, src, destSize - 1);
    dest[destSize - 1] = '\\0';  // 确保以 null 结尾
}

// 安全的内存分配
void *safeMalloc(size_t size) {
    void *ptr = malloc(size);
    if (ptr == NULL && size > 0) {
        fprintf(stderr, "内存分配失败！请求大小：%zu\\n", size);
        exit(1);
    }
    return ptr;
}

int main() {
    char buffer[20];
    safeCopy(buffer, "Hello, World! This is a very long string.", sizeof(buffer));
    printf("buffer = %s\\n", buffer);  // 安全截断
    
    int *data = (int *)safeMalloc(100 * sizeof(int));
    data[0] = 42;
    printf("data[0] = %d\\n", data[0]);
    
    free(data);
    return 0;
}
</code></pre>

## 调试工作流程

当遇到 bug 时，建议按以下步骤排查：

1. **复现问题**：确定 bug 的触发条件
2. **定位范围**：通过添加 printf 输出或设置断点缩小范围
3. **检查变量**：使用监视窗口查看变量的值是否符合预期
4. **追踪调用**：使用调用堆栈查看函数调用链
5. **分析原因**：找到导致错误的根本原因
6. **修复验证**：修复后重新测试，确保问题解决

<div class="tip-box">
    <h4>printf 调试法</h4>
    <p>虽然 VS2026 有强大的调试工具，但简单的 <code>printf</code> 调试仍然很有效。在关键位置添加 <code>printf</code> 输出变量值，可以快速定位问题。调试完成后记得删除这些 <code>printf</code>。</p>
</div>

## 本章小结

在本章中，我们学习了：

1. 错误分为语法错误、运行时错误和逻辑错误
2. VS2026 的断点调试：F9 设断点、F10 逐过程、F11 逐语句
3. 使用监视窗口、局部变量窗口跟踪程序状态
4. 条件断点可以在特定条件下暂停
5. assert 用于开发阶段检查"不应该发生"的条件
6. 良好的代码规范和防御性编程能减少 bug

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch10')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第10章：内存管理与预处理器</div>
    </div>
    <div class="chapter-nav-btn next" onclick="navigateTo('ch12')">
        <div class="btn-label">下一章</div>
        <div>第12章：综合项目实战 &#8594;</div>
    </div>
</div>`;

chapters['ch12'] = `# 第12章：综合项目实战

<div class="chapter-meta">
    <span class="tag tag-advanced">高级</span>
    <span>&#9201; 预计学习时间：6小时</span>
</div>

<div class="info-box">
    <h4>本章学习目标</h4>
    <ul>
        <li>综合运用前面所学知识完成一个完整项目</li>
        <li>掌握项目的需求分析和设计方法</li>
        <li>学会使用结构体数组管理数据</li>
        <li>掌握文件读写实现数据持久化</li>
        <li>培养良好的编程习惯和代码组织能力</li>
    </ul>
</div>

## 项目：学生成绩管理系统

我们将开发一个功能完整的学生成绩管理系统，综合运用结构体、数组、函数、文件操作、动态内存等知识。

### 功能需求

| 功能 | 说明 |
|------|------|
| 添加学生 | 输入学号、姓名、三科成绩 |
| 显示所有 | 以表格形式显示所有学生信息 |
| 查找学生 | 按学号或姓名查找 |
| 修改信息 | 修改学生成绩 |
| 删除学生 | 按学号删除 |
| 统计分析 | 计算平均分、最高分、最低分 |
| 排序功能 | 按成绩或学号排序 |
| 文件保存 | 保存到文件 / 从文件加载 |

### 数据结构设计

<pre><code class="language-c">
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_STUDENTS 100
#define NAME_LEN 50

// 科目枚举
typedef enum {
    CHINESE,  // 语文
    MATH,     // 数学
    ENGLISH   // 英语
} Subject;

// 学生结构体
typedef struct {
    int id;                    // 学号
    char name[NAME_LEN];      // 姓名
    float scores[3];          // 三科成绩
    float total;              // 总分
    float average;            // 平均分
} Student;

// 管理系统结构体
typedef struct {
    Student students[MAX_STUDENTS];
    int count;                // 当前学生数量
    char filename[100];       // 数据文件名
} StudentManager;
</code></pre>

### 函数设计

<pre><code class="language-c">
// 初始化管理器
void initManager(StudentManager *mgr, const char *filename) {
    mgr->count = 0;
    strcpy(mgr->filename, filename);
}

// 计算总分和平均分
void calcTotalAvg(Student *stu) {
    stu->total = stu->scores[CHINESE] + stu->scores[MATH] + stu->scores[ENGLISH];
    stu->average = stu->total / 3.0f;
}

// 添加学生
int addStudent(StudentManager *mgr) {
    if (mgr->count >= MAX_STUDENTS) {
        printf("错误：学生数量已达上限！\\n");
        return 0;
    }
    
    Student *s = &mgr->students[mgr->count];
    
    printf("请输入学号：");
    scanf("%d", &s->id);
    
    // 检查学号是否重复
    for (int i = 0; i < mgr->count; i++) {
        if (mgr->students[i].id == s->id) {
            printf("错误：学号 %d 已存在！\\n", s->id);
            return 0;
        }
    }
    
    printf("请输入姓名：");
    scanf("%49s", s->name);
    
    printf("请输入语文成绩：");
    scanf("%f", &s->scores[CHINESE]);
    
    printf("请输入数学成绩：");
    scanf("%f", &s->scores[MATH]);
    
    printf("请输入英语成绩：");
    scanf("%f", &s->scores[ENGLISH]);
    
    calcTotalAvg(s);
    mgr->count++;
    
    printf("添加成功！\\n");
    return 1;
}

// 显示表头
void printHeader() {
    printf("\\n%-6s %-10s %6s %6s %6s %7s %7s\\n",
           "学号", "姓名", "语文", "数学", "英语", "总分", "平均");
    printf("------------------------------------------------------\\n");
}

// 显示单个学生
void printStudent(const Student *s) {
    printf("%-6d %-10s %6.1f %6.1f %6.1f %7.1f %7.1f\\n",
           s->id, s->name,
           s->scores[CHINESE], s->scores[MATH], s->scores[ENGLISH],
           s->total, s->average);
}

// 显示所有学生
void showAll(StudentManager *mgr) {
    if (mgr->count == 0) {
        printf("暂无学生数据！\\n");
        return;
    }
    
    printHeader();
    for (int i = 0; i < mgr->count; i++) {
        printStudent(&mgr->students[i]);
    }
    printf("------------------------------------------------------\\n");
    printf("共 %d 名学生\\n", mgr->count);
}

// 按学号查找
Student *findById(StudentManager *mgr, int id) {
    for (int i = 0; i < mgr->count; i++) {
        if (mgr->students[i].id == id) {
            return &mgr->students[i];
        }
    }
    return NULL;
}

// 按姓名查找
void findByName(StudentManager *mgr, const char *name) {
    int found = 0;
    for (int i = 0; i < mgr->count; i++) {
        if (strstr(mgr->students[i].name, name) != NULL) {
            if (!found) printHeader();
            printStudent(&mgr->students[i]);
            found++;
        }
    }
    if (!found) {
        printf("未找到包含 \\"%s\\" 的学生\\n", name);
    } else {
        printf("找到 %d 条记录\\n", found);
    }
}

// 删除学生
int deleteStudent(StudentManager *mgr, int id) {
    for (int i = 0; i < mgr->count; i++) {
        if (mgr->students[i].id == id) {
            // 将后面的元素前移
            for (int j = i; j < mgr->count - 1; j++) {
                mgr->students[j] = mgr->students[j + 1];
            }
            mgr->count--;
            printf("删除成功！\\n");
            return 1;
        }
    }
    printf("未找到学号为 %d 的学生\\n", id);
    return 0;
}

// 统计分析
void statistics(StudentManager *mgr) {
    if (mgr->count == 0) {
        printf("暂无数据！\\n");
        return;
    }
    
    float maxScore = mgr->students[0].average;
    float minScore = mgr->students[0].average;
    float totalAvg = 0;
    int maxIdx = 0, minIdx = 0;
    
    for (int i = 0; i < mgr->count; i++) {
        totalAvg += mgr->students[i].average;
        if (mgr->students[i].average > maxScore) {
            maxScore = mgr->students[i].average;
            maxIdx = i;
        }
        if (mgr->students[i].average < minScore) {
            minScore = mgr->students[i].average;
            minIdx = i;
        }
    }
    
    printf("\\n=== 统计分析 ===\\n");
    printf("学生总数：%d\\n", mgr->count);
    printf("最高分：%s（平均 %.1f）\\n", mgr->students[maxIdx].name, maxScore);
    printf("最低分：%s（平均 %.1f）\\n", mgr->students[minIdx].name, minScore);
    printf("全班平均：%.1f\\n", totalAvg / mgr->count);
}

// 按平均分排序（降序）
void sortByAverage(StudentManager *mgr) {
    for (int i = 0; i < mgr->count - 1; i++) {
        for (int j = 0; j < mgr->count - i - 1; j++) {
            if (mgr->students[j].average < mgr->students[j + 1].average) {
                Student temp = mgr->students[j];
                mgr->students[j] = mgr->students[j + 1];
                mgr->students[j + 1] = temp;
            }
        }
    }
    printf("已按平均分降序排列\\n");
}

// 保存到文件
void saveToFile(StudentManager *mgr) {
    FILE *fp = fopen(mgr->filename, "wb");
    if (fp == NULL) {
        printf("保存失败！\\n");
        return;
    }
    
    fwrite(&mgr->count, sizeof(int), 1, fp);
    fwrite(mgr->students, sizeof(Student), mgr->count, fp);
    fclose(fp);
    
    printf("已保存 %d 条记录到 %s\\n", mgr->count, mgr->filename);
}

// 从文件加载
void loadFromFile(StudentManager *mgr) {
    FILE *fp = fopen(mgr->filename, "rb");
    if (fp == NULL) {
        printf("数据文件不存在，将创建新文件\\n");
        return;
    }
    
    fread(&mgr->count, sizeof(int), 1, fp);
    fread(mgr->students, sizeof(Student), mgr->count, fp);
    fclose(fp);
    
    printf("已从 %s 加载 %d 条记录\\n", mgr->filename, mgr->count);
}

// 显示菜单
void showMenu() {
    printf("\\n");
    printf("╔══════════════════════════════════╗\\n");
    printf("║    学生成绩管理系统 v1.0         ║\\n");
    printf("╠══════════════════════════════════╣\\n");
    printf("║  1. 添加学生                     ║\\n");
    printf("║  2. 显示所有学生                 ║\\n");
    printf("║  3. 按学号查找                   ║\\n");
    printf("║  4. 按姓名查找                   ║\\n");
    printf("║  5. 修改成绩                     ║\\n");
    printf("║  6. 删除学生                     ║\\n");
    printf("║  7. 统计分析                     ║\\n");
    printf("║  8. 按成绩排序                   ║\\n");
    printf("║  9. 保存数据                     ║\\n");
    printf("║  0. 退出系统                     ║\\n");
    printf("╚══════════════════════════════════╝\\n");
    printf("请选择操作：");
}
</code></pre>

### 主函数

<pre><code class="language-c">
int main() {
    StudentManager mgr;
    initManager(&mgr, "students.dat");
    loadFromFile(&mgr);
    
    int choice;
    int id;
    char name[NAME_LEN];
    
    do {
        showMenu();
        scanf("%d", &choice);
        
        switch (choice) {
            case 1:
                addStudent(&mgr);
                break;
            case 2:
                showAll(&mgr);
                break;
            case 3:
                printf("请输入学号：");
                scanf("%d", &id);
                Student *s = findById(&mgr, id);
                if (s) {
                    printHeader();
                    printStudent(s);
                } else {
                    printf("未找到学号 %d\\n", id);
                }
                break;
            case 4:
                printf("请输入姓名关键词：");
                scanf("%49s", name);
                findByName(&mgr, name);
                break;
            case 5:
                printf("请输入要修改的学号：");
                scanf("%d", &id);
                s = findById(&mgr, id);
                if (s) {
                    printf("当前成绩：语文%.1f 数学%.1f 英语%.1f\\n",
                           s->scores[0], s->scores[1], s->scores[2]);
                    printf("请输入新的语文成绩："); scanf("%f", &s->scores[0]);
                    printf("请输入新的数学成绩："); scanf("%f", &s->scores[1]);
                    printf("请输入新的英语成绩："); scanf("%f", &s->scores[2]);
                    calcTotalAvg(s);
                    printf("修改成功！\\n");
                } else {
                    printf("未找到！\\n");
                }
                break;
            case 6:
                printf("请输入要删除的学号：");
                scanf("%d", &id);
                deleteStudent(&mgr, id);
                break;
            case 7:
                statistics(&mgr);
                break;
            case 8:
                sortByAverage(&mgr);
                showAll(&mgr);
                break;
            case 9:
                saveToFile(&mgr);
                break;
            case 0:
                saveToFile(&mgr);
                printf("感谢使用，再见！\\n");
                break;
            default:
                printf("无效选择，请重试\\n");
        }
    } while (choice != 0);
    
    return 0;
}
</code></pre>

<div class="tip-box">
    <h4>项目扩展思路</h4>
    <ul>
        <li>添加按单科成绩排序的功能</li>
        <li>添加成绩等级判定（优秀/良好/及格/不及格）</li>
        <li>支持从 CSV 文件导入导出数据</li>
        <li>添加用户登录和权限管理</li>
        <li>使用链表替代数组实现动态扩展</li>
    </ul>
</div>

## 代码组织建议

对于较大的项目，建议将代码分成多个文件：

| 文件 | 内容 |
|------|------|
| \`main.c\` | 主函数和菜单逻辑 |
| \`student.h\` | 结构体定义和函数声明 |
| \`student.c\` | 学生管理相关函数实现 |
| \`fileio.h\` / \`fileio.c\` | 文件读写函数 |

## 编程最佳实践总结

| 实践 | 说明 |
|------|------|
| 变量初始化 | 声明变量时总是进行初始化 |
| 边界检查 | 数组访问前检查下标，指针使用前检查 NULL |
| 内存管理 | malloc/free 配对使用，释放后置空 |
| 错误处理 | 检查函数返回值，处理异常情况 |
| 代码注释 | 关键逻辑添加注释，函数前写明功能 |
| 命名规范 | 使用有意义的变量名，保持风格一致 |
| 模块化 | 将功能分解为独立的函数和文件 |
| 版本控制 | 使用 Git 管理代码版本 |

<div class="info-box">
    <h4>恭喜你完成了所有课程！</h4>
    <p>你已经掌握了 C 语言的核心知识：变量与数据类型、运算符、控制流程、函数、数组、指针、结构体、文件操作、内存管理等。接下来要做的就是<strong>多写代码、多做项目</strong>，在实践中不断提升编程能力。</p>
</div>

## 推荐学习资源

| 资源 | 说明 |
|------|------|
| 《C Primer Plus》 | 经典 C 语言入门教材 |
| 《C 和指针》 | 深入理解指针 |
| 《C 专家编程》 | 进阶 C 语言技巧 |
| LeetCode | 算法练习平台 |
| GitHub | 开源项目学习 |

<div class="chapter-nav">
    <div class="chapter-nav-btn" onclick="navigateTo('ch11')">
        <div class="btn-label">上一章</div>
        <div>&#8592; 第11章：调试技巧与最佳实践</div>
    </div>
    <div></div>
</div>`;


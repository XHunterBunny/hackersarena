import type { Chapter } from './types'

export const linuxA: Chapter[] = [
  {
    title: '01 · Getting started',
    lessons: [
      {
        id: 'lx-01-what-is-linux',
        title: 'L01. What Linux is: kernel, distros, open source',
        mins: 12,
        icon: 'terminal',
        blocks: [
          { t: 'p', v: 'Linux runs most of the internet: web servers, phones (Android is built on it), routers, smart TVs, supercomputers and nearly every cloud machine you will ever attack or defend. If you want a career in security, Linux is the ground you stand on. This lesson explains what Linux actually is, so the commands in later lessons make sense.' },
          { t: 'badges', v: [{ icon: 'cpu', label: 'Kernel' }, { icon: 'layers', label: 'Distros' }, { icon: 'unlock', label: 'Open source' }, { icon: 'server', label: 'Everywhere' }] },
          { t: 'h', v: 'Kernel vs operating system' },
          { t: 'p', v: 'Strictly speaking, "Linux" is only the kernel: the core program that talks to hardware, schedules processes, manages memory and enforces who may touch what. Linus Torvalds started it in 1991. On its own a kernel is not usable, so it is bundled with userland tools (the shell, core utilities, libraries, a package manager, often a desktop). A bundle like that is called a distribution, or distro.' },
          { t: 'visual', id: 'boot-flow', caption: 'From power button to login: firmware, bootloader, kernel, init system, your shell.' },
          { t: 'h', v: 'Popular distributions' },
          { t: 'table', head: ['Distro', 'Family', 'Good for'], rows: [
            ['Debian', 'Debian', 'Rock-solid servers; the base of many others'],
            ['Ubuntu', 'Debian', 'Beginners, cloud images, huge community (our reference)'],
            ['Kali Linux', 'Debian', 'Security tooling pre-installed (lab use only)'],
            ['Fedora / RHEL', 'Red Hat', 'Enterprise servers, SELinux by default'],
            ['Arch', 'Independent', 'Learning by building everything yourself'],
            ['Alpine', 'Independent', 'Tiny containers, minimal attack surface'],
          ] },
          { t: 'p', v: 'Commands in this course target Debian and Ubuntu. Most of them work everywhere; the main difference between families is the package manager (apt on Debian-family, dnf on Red Hat-family, pacman on Arch).' },
          { t: 'h', v: 'Open source, and why security people care' },
          { t: 'p', v: "Linux is released under the GPL licence: anyone can read the source, modify it and redistribute it, as long as they share changes under the same terms. For defenders this means thousands of independent eyes can audit the code, and you can inspect exactly what your system does. It is not magic: open code still has bugs, and many famous vulnerabilities lived in it for years. But fixes are public, fast and verifiable." },
          { t: 'code', lang: 'bash', v: `# Who am I talking to? Identify the system
uname -a            # kernel name, version, architecture
cat /etc/os-release # which distro and version
uname -r            # just the kernel release
hostname            # machine name
uptime              # how long it has been running, load average` },
          { t: 'term', title: 'first-look', lines: [
            { k: 'cmd', v: 'uname -sr' },
            { k: 'out', v: 'Linux 6.8.0-45-generic' },
            { k: 'cmd', v: 'cat /etc/os-release | head -n 3' },
            { k: 'out', v: 'PRETTY_NAME="Ubuntu 24.04 LTS"' },
            { k: 'out', v: 'NAME="Ubuntu"' },
            { k: 'out', v: 'VERSION_ID="24.04"' },
            { k: 'cmd', v: 'uptime -p' },
            { k: 'ok', v: 'up 3 hours, 12 minutes' },
          ] },
          { t: 'cards', v: [
            { icon: 'cpu', title: 'Kernel', v: 'Hardware access, processes, memory, permissions enforcement.' },
            { icon: 'terminal', title: 'Shell', v: 'The program that reads your commands (bash is the default on Ubuntu).' },
            { icon: 'layers', title: 'Userland', v: 'Tools like ls, grep, cp, plus libraries. Mostly GNU software.' },
            { icon: 'book', title: 'Package manager', v: 'Installs and updates software and verifies signatures.' },
          ] },
          { t: 'note', kind: 'info', v: 'Everything is a file is a core Linux idea. Regular files, directories, devices (like your disk) and even running-process info are exposed through the filesystem. That is why a handful of file tools can do so much.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Open a terminal', v: 'On a Linux VM or WSL, open the terminal app. A lab VM is the best place to practise.' },
            { title: 'Identify your system', v: 'Run uname -a and cat /etc/os-release. Write down the kernel version and distro.' },
            { title: 'Find your init system', v: 'Run ps -p 1 -o comm=. Process 1 is the first program the kernel starts (usually systemd).' },
            { title: 'Look at the kernel as files', v: 'Run head -n 5 /proc/cpuinfo and head -n 3 /proc/meminfo to see hardware info exposed as plain text.' },
          ] },
          { t: 'note', kind: 'tip', v: "Practise in a virtual machine or a disposable container, never on a machine that holds data you can't lose. Mistakes in Linux are usually instant and unforgiving." },
          { t: 'quiz', q: 'Which statement is most accurate?', options: ['Linux is a full operating system made by one company', 'Linux is the kernel; distributions bundle it with other software', 'Linux and Ubuntu are competing kernels', 'The kernel is just the desktop environment'], answer: 1, why: 'Linux proper is the kernel. A distribution such as Ubuntu or Debian combines it with userland tools, a package manager and often a desktop.' },
          { t: 'sources', v: [
            { label: 'Linux kernel documentation', url: 'https://www.kernel.org/doc/html/latest/', note: 'Official kernel docs' },
            { label: 'TLDP Introduction to Linux', url: 'https://tldp.org/LDP/intro-linux/html/', note: 'Beginner guide' },
          ] },
        ],
      },
      {
        id: 'lx-02-terminal',
        title: 'L02. The terminal and the shell',
        mins: 14,
        icon: 'terminal',
        blocks: [
          { t: 'p', v: 'The graphical desktop is a convenience layer. Servers, containers and most security tools live in the terminal, where you type text commands and get text back. It feels slow for ten minutes, then becomes the fastest way to work, and it is scriptable in a way clicking never is.' },
          { t: 'badges', v: [{ icon: 'terminal', label: 'Terminal' }, { icon: 'code', label: 'Shell' }, { icon: 'zap', label: 'Flags' }, { icon: 'repeat', label: 'Exit codes' }] },
          { t: 'h', v: 'Terminal vs shell' },
          { t: 'p', v: 'The terminal is the window (a terminal emulator). The shell is the program inside it that reads what you type, interprets it and launches other programs. On Ubuntu the default shell is bash; others include zsh and fish. You can see which one you use with echo $SHELL.' },
          { t: 'h', v: 'Anatomy of a prompt' },
          { t: 'code', lang: 'bash', v: `alice@lab:~/projects$
# alice      = your username
# lab        = the hostname of this machine
# ~/projects = current directory (~ means your home directory)
# $          = you are a normal user (# would mean root)` },
          { t: 'p', v: 'A trailing # instead of $ is a warning sign: you are root, the all-powerful account, and any mistake can damage the whole system.' },
          { t: 'h', v: 'Anatomy of a command' },
          { t: 'code', lang: 'bash', v: `# command  options(flags)  arguments
ls         -l -a            /etc
ls         -la              /etc      # short flags can be combined
ls         --all --long     /etc      # long flags use two dashes
cp         -v  a.txt  b.txt           # -v = verbose; two arguments
echo "hello   world"                   # quotes keep spaces together` },
          { t: 'table', head: ['Part', 'Example', 'Meaning'], rows: [
            ['Command', 'ls', 'The program to run'],
            ['Short flag', '-l', 'One dash, one letter, can be stacked (-la)'],
            ['Long flag', '--all', 'Two dashes, readable word'],
            ['Flag with value', '-n 5 / --lines=5', 'Option that takes a parameter'],
            ['Argument', '/etc', 'What the command acts on'],
          ] },
          { t: 'p', v: 'Linux is case-sensitive: File.txt, file.txt and FILE.TXT are three different files. Spaces separate words, so a filename with a space needs quotes or a backslash: "my notes.txt" or my\\ notes.txt.' },
          { t: 'term', title: 'first-commands', lines: [
            { k: 'cmd', v: 'whoami' },
            { k: 'out', v: 'alice' },
            { k: 'cmd', v: 'echo "Hello, $USER"' },
            { k: 'out', v: 'Hello, alice' },
            { k: 'cmd', v: 'ls /nonexistent' },
            { k: 'err', v: "ls: cannot access '/nonexistent': No such file or directory" },
            { k: 'cmd', v: 'echo $?' },
            { k: 'warn', v: '2   (non-zero exit code means the last command failed)' },
            { k: 'cmd', v: 'clear' },
          ] },
          { t: 'h', v: 'Exit codes and chaining' },
          { t: 'p', v: 'Every command finishes with an exit code, stored in $?. Zero means success; anything else means some kind of failure. You can chain commands using that idea.' },
          { t: 'code', lang: 'bash', v: `mkdir demo && cd demo     # && : run the second only if the first succeeded
ls /nope || echo "failed" # || : run the second only if the first failed
date; whoami; pwd         # ;  : run all, one after another
sleep 30                  # press Ctrl+C to interrupt a running command
# Ctrl+L clears the screen, Ctrl+D ends input / logs out, Ctrl+Z suspends` },
          { t: 'note', kind: 'warn', v: 'Never paste commands from a website into your terminal without reading them. Hidden characters or chained commands (; && |) can do more than they appear to. Attackers rely on this, especially with curl URL | sudo bash one-liners.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Read your prompt', v: 'Identify user, host and current directory. Run whoami, hostname and echo $SHELL.' },
            { title: 'Combine flags', v: 'Run ls -l, then ls -la, then ls -lh. What changed each time?' },
            { title: 'Cause a failure', v: 'Run ls /does-not-exist, then echo $?. Then run ls ~, then echo $? again.' },
            { title: 'Chain commands', v: 'Run mkdir -p ~/lab && cd ~/lab && pwd. You will use this folder in later lessons.' },
          ] },
          { t: 'quiz', q: 'What does the command "ls /nope || echo failed" do when /nope does not exist?', options: ['Prints the directory listing', 'Prints only an error', 'Prints the ls error and then "failed"', 'Does nothing'], answer: 2, why: 'ls fails and writes its error to the terminal. Because || runs the right side when the left side fails (non-zero exit), echo then prints "failed".' },
          { t: 'sources', v: [
            { label: 'Ubuntu command line for beginners', url: 'https://ubuntu.com/tutorials/command-line-for-beginners', note: 'Hands-on tutorial' },
            { label: 'Bash reference manual', url: 'https://www.gnu.org/software/bash/manual/', note: 'Definitive shell docs' },
          ] },
        ],
      },
      {
        id: 'lx-03-filesystem',
        title: 'L03. The filesystem tree and navigation',
        mins: 15,
        icon: 'map',
        blocks: [
          { t: 'p', v: 'Windows has drive letters; Linux has a single tree that starts at one root, written /. Every disk, USB stick and network share is attached (mounted) somewhere on that tree. Learn the standard layout and you can find almost anything on any Linux box, which is exactly what you need when investigating a compromised server.' },
          { t: 'badges', v: [{ icon: 'map', label: 'Root /' }, { icon: 'layers', label: 'Standard dirs' }, { icon: 'link', label: 'Paths' }, { icon: 'search', label: 'Navigation' }] },
          { t: 'visual', id: 'linux-fs', caption: 'The Linux directory tree: one root, everything hangs below it.' },
          { t: 'h', v: 'Key directories' },
          { t: 'table', head: ['Path', 'Purpose', 'Security relevance'], rows: [
            ['/', 'Root of the whole tree', 'Not the same as /root'],
            ['/home', 'Personal folders of users', 'Shell history, SSH keys, secrets'],
            ['/root', 'Home of the root user', 'Only root may read it'],
            ['/etc', 'System configuration (text files)', 'Users, services, SSH config'],
            ['/var', 'Variable data: logs, mail, caches', '/var/log holds the evidence'],
            ['/usr', 'Installed programs and libraries', 'Binaries in /usr/bin'],
            ['/bin, /sbin', 'Essential commands (often links into /usr)', 'Tampered binaries = rootkit sign'],
            ['/tmp', 'Temporary files, world-writable', 'Common place for attackers to drop files'],
            ['/proc', 'Virtual files describing processes and kernel', 'Not on disk; live view'],
            ['/dev', 'Device files (disks, terminals)', '/dev/null discards output'],
          ] },
          { t: 'h', v: 'Absolute vs relative paths' },
          { t: 'p', v: 'An absolute path starts with / and describes the location from the root: /etc/ssh/sshd_config. A relative path does not start with / and is interpreted from your current directory. Two special names help: . is "here" and .. is "the parent directory". The shortcut ~ expands to your home directory, and cd - jumps back to the previous directory.' },
          { t: 'code', lang: 'bash', v: `pwd                 # print working directory (where am I?)
ls                  # list contents
ls -la              # long format, including hidden files (names starting with .)
ls -lh /var/log     # human-readable sizes
cd /etc             # absolute path
cd ssh              # relative: now in /etc/ssh
cd ..               # up one level
cd ~                # home (same as plain: cd)
cd -                # back to previous directory` },
          { t: 'term', title: 'navigating', lines: [
            { k: 'cmd', v: 'pwd' },
            { k: 'out', v: '/home/alice' },
            { k: 'cmd', v: 'cd /var/log' },
            { k: 'cmd', v: 'ls -lh | head -n 4' },
            { k: 'out', v: '-rw-r--r-- 1 root root  12K Sep 30 09:01 alternatives.log' },
            { k: 'out', v: 'drwxr-xr-x 2 root root 4.0K Sep 29 06:25 apt' },
            { k: 'out', v: '-rw-r----- 1 root adm   88K Sep 30 10:22 auth.log' },
            { k: 'cmd', v: 'cd ../../etc/ssh && pwd' },
            { k: 'ok', v: '/etc/ssh' },
            { k: 'cmd', v: 'cd /root' },
            { k: 'err', v: 'bash: cd: /root: Permission denied' },
          ] },
          { t: 'p', v: 'Hidden files are not secret, just skipped by default. Configuration such as .bashrc, .ssh/ and .bash_history live in your home directory as dotfiles, so ls -a is the first thing to run when looking around.' },
          { t: 'h', v: 'Useful ls flags' },
          { t: 'list', v: ['-l long format with permissions, owner, size, date', '-a include hidden files', '-h human-readable sizes (K, M, G)', '-t sort by modification time, newest first', '-S sort by size, -r reverse the order', '-R recurse into subdirectories', '-d show the directory itself, not its contents'] },
          { t: 'note', kind: 'tip', v: 'Reading /proc is safe and teaches a lot: cat /proc/cpuinfo, cat /proc/meminfo, or ls /proc/$$ to see files describing your own shell process.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Find yourself', v: 'Run pwd, then cd / and ls. Identify at least five directories from the table.' },
            { title: 'Mix absolute and relative', v: 'From your home, run cd /etc/ssh then cd ../.. and pwd. Where did you land?' },
            { title: 'Spot hidden files', v: 'In your home directory compare ls with ls -la. List three dotfiles you find.' },
            { title: 'Find the biggest log', v: 'Run ls -lhS /var/log | head. Some files will be unreadable: that is permissions at work (see L08).' },
          ] },
          { t: 'quiz', q: 'You are in /home/alice. Which command takes you to /home?', options: ['cd /', 'cd ../home/alice', 'cd ..', 'cd ~'], answer: 2, why: 'The .. entry means the parent directory. The parent of /home/alice is /home. cd ~ would return to /home/alice, and cd / goes to the root.' },
          { t: 'sources', v: [
            { label: 'TLDP Introduction to Linux: files and the filesystem', url: 'https://tldp.org/LDP/intro-linux/html/', note: 'Directory layout overview' },
            { label: 'GNU coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/', note: 'ls, cd-related utilities' },
          ] },
        ],
      },
      {
        id: 'lx-04-file-ops',
        title: 'L04. Working with files',
        mins: 16,
        icon: 'file',
        blocks: [
          { t: 'p', v: "Now you can move around; time to create, copy, move and delete things. These commands are simple, but the shell has no recycle bin: rm is permanent. Good habits here prevent the kind of accident that ends with an empty home directory." },
          { t: 'badges', v: [{ icon: 'file', label: 'touch / mkdir' }, { icon: 'repeat', label: 'cp / mv' }, { icon: 'link', label: 'ln' }, { icon: 'fire', label: 'rm' }, { icon: 'puzzle', label: 'Globbing' }] },
          { t: 'h', v: 'The core tools' },
          { t: 'table', head: ['Command', 'Does', 'Handy flags'], rows: [
            ['touch f', 'Create empty file or update timestamp', ''],
            ['mkdir d', 'Create a directory', '-p create parents, no error if exists'],
            ['cp a b', 'Copy a to b', '-r directories, -i ask before overwrite, -v verbose, -p keep mode/times'],
            ['mv a b', 'Move or rename', '-i ask, -n never overwrite, -v verbose'],
            ['rm f', 'Delete a file permanently', '-i ask, -r recursive, -f force (no questions)'],
            ['rmdir d', 'Delete an empty directory only', 'Safe: fails if not empty'],
            ['ln -s t l', 'Create a symbolic link l pointing to t', 'ln without -s makes a hard link'],
          ] },
          { t: 'code', lang: 'bash', v: `mkdir -p ~/lab/notes/2026      # make nested dirs in one go
cd ~/lab
touch a.txt b.txt c.log        # three empty files
cp a.txt a.bak                 # copy
cp -r notes notes-backup       # copy a directory needs -r
mv b.txt notes/                # move into a directory
mv c.log report.log            # rename (move to a new name)
ln -s notes/2026 current       # symlink: current -> notes/2026
ls -l                          # the l at the start of a line marks a link` },
          { t: 'h', v: 'Wildcards (globbing)' },
          { t: 'p', v: 'The shell, not the command, expands wildcard patterns before running it. This means rm *.log becomes rm a.log b.log ... before rm ever starts. Always preview with ls first.' },
          { t: 'table', head: ['Pattern', 'Matches', 'Example'], rows: [
            ['*', 'Any characters (including none)', '*.txt'],
            ['?', 'Exactly one character', 'file?.txt'],
            ['[abc]', 'One of the listed characters', 'log[12].txt'],
            ['[0-9]', 'A range', 'img[0-9][0-9].png'],
            ['{a,b}', 'Brace expansion (generates words)', 'cp file.{txt,bak}'],
          ] },
          { t: 'term', title: 'globbing-and-safety', lines: [
            { k: 'cmd', v: 'touch app1.log app2.log app10.log notes.txt' },
            { k: 'cmd', v: 'ls app?.log' },
            { k: 'out', v: 'app1.log  app2.log' },
            { k: 'cmd', v: 'ls *.log' },
            { k: 'out', v: 'app10.log  app1.log  app2.log' },
            { k: 'cmd', v: 'rm -i *.log' },
            { k: 'warn', v: "rm: remove regular empty file 'app10.log'? y" },
            { k: 'cmd', v: 'rmdir notes-backup' },
            { k: 'err', v: "rmdir: failed to remove 'notes-backup': Directory not empty" },
          ] },
          { t: 'h', v: 'Symbolic vs hard links' },
          { t: 'p', v: 'A symbolic link is a tiny file containing a path, like a shortcut; if the target is deleted the link dangles. A hard link is a second name for the same data on disk: the data is freed only when the last name is removed. Symlinks can cross filesystems and point to directories; hard links cannot. Security note: attackers abuse symlinks in writable places like /tmp, so privileged scripts should never blindly write to predictable /tmp names.' },
          { t: 'note', kind: 'warn', v: 'rm -rf deletes recursively and silently. A typo such as rm -rf / home/alice/tmp (note the stray space) or an empty variable in rm -rf "$DIR"/ can wipe everything. Habits: run ls with the same pattern first, use rm -i or rm -I while learning, never run rm -rf with sudo unless you have read the command twice, and quote your variables.' },
          { t: 'list', v: ['Preview: ls PATTERN, then rm PATTERN', 'Use -i (ask) and -v (show what happened) while learning', 'Prefer mv to a holding directory over rm when unsure', 'Back up (cp -a) before bulk renames or edits', 'Use tab completion so you never mistype a path', 'Avoid spaces in filenames you create; quote them when they exist'] },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Build a sandbox', v: 'mkdir -p ~/lab/sandbox && cd ~/lab/sandbox, then touch one.txt two.txt three.md.' },
            { title: 'Practise globs', v: 'Run ls *.txt, ls t*, and ls ?????.md (five letters) and predict the result before pressing enter.' },
            { title: 'Copy, rename, move', v: 'cp -v one.txt one.bak, mv -v two.txt 2.txt, mkdir archive, mv *.bak archive/.' },
            { title: 'Link and clean up', v: 'ln -s archive latest, ls -l, then cd ~/lab and remove the sandbox with rm -ri sandbox, answering each prompt.' },
          ] },
          { t: 'quiz', q: 'Why should you run "ls *.log" before "rm *.log"?', options: ['ls makes rm faster', 'rm cannot read wildcards itself', 'The shell expands the pattern first, so ls shows exactly which files rm would delete', 'It creates a backup of the files'], answer: 2, why: 'Globbing is done by the shell. The same expansion happens for both commands, so the ls output is a faithful preview of rm.' },
          { t: 'sources', v: [
            { label: 'GNU coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/', note: 'cp, mv, rm, ln, mkdir, touch' },
            { label: 'Bash manual: filename expansion', url: 'https://www.gnu.org/software/bash/manual/', note: 'Globbing rules' },
          ] },
        ],
      },
    ],
  },
  {
    title: '02 · Reading, finding & permissions',
    lessons: [
      {
        id: 'lx-05-view-search',
        title: 'L05. Viewing and searching',
        mins: 18,
        icon: 'search',
        blocks: [
          { t: 'p', v: 'Most of Linux administration and incident response is reading text: configuration files, logs, command output. This lesson gives you the tools to read files of any size and to find both files and content inside them. grep and find are among the most used commands of a security analyst.' },
          { t: 'badges', v: [{ icon: 'eye', label: 'cat / less' }, { icon: 'file', label: 'head / tail' }, { icon: 'search', label: 'grep' }, { icon: 'map', label: 'find / locate' }] },
          { t: 'h', v: 'Looking at files' },
          { t: 'table', head: ['Tool', 'Use it for', 'Key options'], rows: [
            ['cat', 'Print a short file, or join files', '-n number lines'],
            ['less', 'Scroll a big file (q quits)', '/text search, n next, G end, g start, F follow'],
            ['head', 'First lines', '-n 20'],
            ['tail', 'Last lines; watch growing logs', '-n 20, -f follow live'],
            ['wc', 'Count lines/words/bytes', '-l lines only'],
            ['sort / uniq', 'Order and de-duplicate', 'sort | uniq -c counts repeats'],
          ] },
          { t: 'code', lang: 'bash', v: `cat /etc/hostname              # small file: dump it
less /var/log/syslog           # big file: page through (q to quit)
head -n 5 /etc/passwd          # first five lines
tail -n 20 /var/log/syslog     # last twenty lines
tail -f /var/log/syslog        # follow new lines live, Ctrl+C to stop
wc -l /etc/passwd              # number of lines` },
          { t: 'h', v: 'grep: search inside text' },
          { t: 'p', v: 'grep prints lines matching a pattern. The pattern is a regular expression, so characters like . * [ ] ^ $ have meaning: ^ anchors to line start and $ to line end. Quote patterns so the shell does not touch them.' },
          { t: 'code', lang: 'bash', v: `grep "root" /etc/passwd            # lines containing root
grep -i "error" app.log            # ignore case
grep -n "failed" auth.log          # show line numbers
grep -v "^#" /etc/ssh/sshd_config  # invert: hide comment lines
grep -c "Failed password" auth.log # just count matching lines
grep -r "password" ~/lab           # search recursively through a directory
grep -E "fail(ed|ure)" auth.log    # extended regex: alternatives
grep -w "sh" /etc/passwd           # whole word only
grep -C 2 "sudo" auth.log          # 2 lines of context around matches` },
          { t: 'term', title: 'log-triage', lines: [
            { k: 'cmd', v: 'sudo grep -c "Failed password" /var/log/auth.log' },
            { k: 'warn', v: '37' },
            { k: 'cmd', v: 'sudo grep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -rn | head -n 3' },
            { k: 'out', v: '     31 203.0.113.44' },
            { k: 'out', v: '      4 198.51.100.7' },
            { k: 'out', v: '      2 192.0.2.15' },
            { k: 'ok', v: 'One address is responsible for most failed SSH logins' },
            { k: 'cmd', v: 'grep -rn "TODO" ~/lab 2>/dev/null' },
            { k: 'out', v: '/home/alice/lab/notes/plan.txt:3:TODO: rotate keys' },
          ] },
          { t: 'p', v: 'That pipeline (|) feeds the output of one command into the next. It is the Unix philosophy: small tools, each doing one job, joined together. Here the counting pipeline reveals a probable brute-force source. Note the 2>/dev/null, which throws away error messages (stream 2) such as "Permission denied" noise.' },
          { t: 'h', v: 'Finding files' },
          { t: 'code', lang: 'bash', v: `find ~ -name "*.txt"                 # by name (quote the glob!)
find ~ -iname "readme*"              # case-insensitive name
find /var/log -type f -size +1M      # regular files over 1 MB
find ~ -type d -name "backup"        # directories only
find ~ -mtime -1                     # modified in the last 24 hours
find /usr/bin -perm -4000 2>/dev/null # setuid files (see L08)
find ~/lab -name "*.tmp" -delete     # act on results: DANGEROUS, preview first
find ~ -name "*.log" -exec wc -l {} + # run a command on each result
locate passwd                        # instant lookup in a prebuilt index
sudo updatedb                        # refresh the locate index` },
          { t: 'note', kind: 'info', v: "find walks the real disk so it is always current but slower; locate reads a database (refreshed daily) so it is instant but can miss brand-new files and can list files you can't otherwise access by name. Install it with sudo apt install plocate if missing." },
          { t: 'note', kind: 'warn', v: 'Put -delete or -exec rm last and only after you have run the same find without it. Order matters: find . -delete -name x deletes everything because the tests are evaluated left to right.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Read a system file', v: 'Run wc -l /etc/passwd, then head -n 3 /etc/passwd and tail -n 3 /etc/passwd.' },
            { title: 'Filter comments', v: 'Run grep -v "^#" /etc/ssh/sshd_config | grep -v "^$" to see only active settings.' },
            { title: 'Build a test tree', v: 'Create ~/lab/logs/a.log with a few lines using printf "ok\\nERROR one\\nok\\nerror two\\n" > ~/lab/logs/a.log.' },
            { title: 'Search it', v: 'Compare grep error, grep -i error and grep -ic error on that file, then find ~/lab -name "*.log".' },
          ] },
          { t: 'quiz', q: 'Which command lists the lines of sshd_config that are NOT comments?', options: ['grep "#" sshd_config', 'grep -v "^#" sshd_config', 'grep -c "#" sshd_config', 'find sshd_config -not comment'], answer: 1, why: '-v inverts the match and ^# matches lines beginning with #, so it keeps everything else.' },
          { t: 'sources', v: [
            { label: 'GNU coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/', note: 'cat, head, tail, sort, uniq, wc' },
            { label: 'man7.org man pages', url: 'https://man7.org/linux/man-pages/', note: 'Look up grep(1) and find(1)' },
          ] },
        ],
      },
      {
        id: 'lx-06-help-shell',
        title: 'L06. Getting help and shell productivity',
        mins: 16,
        icon: 'book',
        blocks: [
          { t: 'p', v: 'Nobody memorises every flag. Professionals are fast because they know how to look things up and how to make the shell do the typing for them. This lesson covers built-in help, history, aliases, environment variables and the all-important PATH, which also matters for security.' },
          { t: 'badges', v: [{ icon: 'book', label: 'man / --help' }, { icon: 'zap', label: 'Tab & history' }, { icon: 'key', label: 'Env vars' }, { icon: 'map', label: 'PATH' }] },
          { t: 'h', v: 'Where to find answers' },
          { t: 'table', head: ['Source', 'Command', 'Best for'], rows: [
            ['Short help', 'ls --help', 'Quick list of flags'],
            ['Manual page', 'man ls', 'Complete reference (q quits, /word searches)'],
            ['Keyword search', 'man -k copy  (or apropos copy)', 'You forgot the command name'],
            ['What is this?', 'whatis grep, type cd', 'One-line summary; shows builtin/alias/file'],
            ['Examples', 'tldr tar', 'Community cheat sheets (sudo apt install tldr)'],
            ['Bash builtins', 'help cd', 'Commands built into the shell itself'],
          ] },
          { t: 'code', lang: 'bash', v: `man grep                # read the manual; press q to leave
man 5 passwd            # section 5 = file formats (section 1 = commands)
man -k "copy file"      # search manual descriptions
ls --help | less        # pipe long help into a pager
type ls cd pwd          # is each one an alias, builtin, or file?
which python3           # path of the executable that would run
tldr tar                # short practical examples` },
          { t: 'h', v: 'Typing less' },
          { t: 'list', v: ['Tab completes commands and paths; press Tab twice to list options', 'Up/Down arrows walk through previous commands', 'Ctrl+R reverse-searches your history as you type', 'Ctrl+A / Ctrl+E jump to start / end of line; Ctrl+W deletes a word; Ctrl+U deletes to line start', '!! repeats the last command; sudo !! re-runs it with sudo', 'Alt+. inserts the last argument of the previous command'] },
          { t: 'code', lang: 'bash', v: `history | tail -n 5        # recent commands with numbers
!42                        # re-run history entry 42
history -c                 # clear this session's history (in memory)
# Tip: start a command with a space to keep it out of history when
# HISTCONTROL=ignorespace is set (default on Ubuntu)

alias ll='ls -lah'         # shortcut for this session
alias gs='git status'
alias                      # list all aliases
unalias ll                 # remove one
# Put aliases in ~/.bashrc to make them permanent, then:
source ~/.bashrc           # reload the file` },
          { t: 'term', title: 'env-and-path', lines: [
            { k: 'cmd', v: 'echo $HOME $USER' },
            { k: 'out', v: '/home/alice alice' },
            { k: 'cmd', v: 'echo $PATH' },
            { k: 'out', v: '/usr/local/bin:/usr/bin:/bin:/usr/local/games' },
            { k: 'cmd', v: 'which ls' },
            { k: 'out', v: '/usr/bin/ls' },
            { k: 'cmd', v: 'MYVAR=lab; echo $MYVAR' },
            { k: 'out', v: 'lab' },
            { k: 'cmd', v: 'bash -c \'echo "child sees: $MYVAR"\'' },
            { k: 'warn', v: 'child sees:   (not exported, so child processes cannot see it)' },
            { k: 'cmd', v: 'export MYVAR; bash -c \'echo "child sees: $MYVAR"\'' },
            { k: 'ok', v: 'child sees: lab' },
          ] },
          { t: 'h', v: 'Environment variables and PATH' },
          { t: 'p', v: 'Variables hold text. A plain variable (NAME=value, no spaces around =) exists only in the current shell; export makes it an environment variable inherited by programs you start. View them with env or printenv. PATH is a colon-separated list of directories the shell searches, left to right, when you type a bare command name. That is why ls works from anywhere.' },
          { t: 'code', lang: 'bash', v: `export EDITOR=nano              # tools read this to pick your editor
export PATH="$HOME/bin:$PATH"   # add your own bin directory to the front
printenv | sort | head          # see what is set
unset MYVAR                     # remove a variable
mkdir -p ~/bin && printf '#!/bin/bash\\necho hi from my script\\n' > ~/bin/hi
chmod +x ~/bin/hi && hi         # runs because ~/bin is now in PATH` },
          { t: 'note', kind: 'warn', v: 'Never put . (current directory) or a world-writable folder such as /tmp in PATH, and be careful about putting custom folders first. An attacker who can drop a file called ls into an early PATH directory gets their code run whenever you or a privileged script type ls. Also, do not keep passwords in command lines or environment variables you export widely: they land in history and are visible to other processes.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Learn a command', v: 'Open man cp, find the -n flag by typing /-n then Enter, then quit with q.' },
            { title: 'Use history search', v: 'Run a few commands, press Ctrl+R, type part of one, and press Enter to run it.' },
            { title: 'Make an alias', v: "Run alias ll='ls -lah' and use it. Append the same line to ~/.bashrc with echo and reload using source ~/.bashrc." },
            { title: 'Explore PATH', v: 'Run echo $PATH | tr ":" "\\n" to list each directory, then use which and type to see where three commands come from.' },
          ] },
          { t: 'quiz', q: 'Why is putting "." at the start of PATH risky?', options: ['It slows down the shell', 'A malicious file in the current directory named like a common command would run instead of the real one', 'It disables tab completion', 'It hides environment variables'], answer: 1, why: 'PATH is searched in order. With . first, simply cd-ing into a directory with a planted ls or sudo script makes the shell run the attacker\'s version.' },
          { t: 'sources', v: [
            { label: 'Bash reference manual', url: 'https://www.gnu.org/software/bash/manual/', note: 'History, aliases, variables' },
            { label: 'man7.org man pages', url: 'https://man7.org/linux/man-pages/', note: 'Online manuals' },
          ] },
        ],
      },
      {
        id: 'lx-07-users-groups',
        title: 'L07. Users, groups and sudo',
        mins: 16,
        icon: 'key',
        blocks: [
          { t: 'p', v: 'Linux is a multi-user system from the ground up. Every process runs as some user, every file belongs to a user and a group, and the kernel checks those identities on every access. Understanding accounts is the base of least privilege: give people and programs only the access they need, nothing more.' },
          { t: 'badges', v: [{ icon: 'key', label: 'UID / GID' }, { icon: 'shield', label: 'Least privilege' }, { icon: 'lock', label: 'sudo' }, { icon: 'file', label: 'passwd/shadow' }] },
          { t: 'h', v: 'Identities' },
          { t: 'p', v: 'Users are really numbers: a UID. Root is UID 0 and bypasses almost every permission check. System accounts (daemons like www-data) usually have low UIDs and no login shell; normal people start from 1000 on Debian and Ubuntu. Groups have GIDs, and a user has one primary group plus any number of supplementary groups.' },
          { t: 'code', lang: 'bash', v: `id                 # uid, gid, and all groups of the current user
id root            # inspect another account
whoami             # just the username
groups             # group names
who                # who is logged in
w                  # same, plus what they are doing
last -n 5          # recent logins
getent passwd alice # lookup that also works with network directories` },
          { t: 'h', v: 'The account files' },
          { t: 'table', head: ['File', 'Readable by', 'Contains'], rows: [
            ['/etc/passwd', 'Everyone', 'name:x:UID:GID:comment:home:shell'],
            ['/etc/shadow', 'root (and shadow group)', 'Password hashes, ageing info'],
            ['/etc/group', 'Everyone', 'group:x:GID:member,member'],
            ['/etc/sudoers', 'root only', 'Who may run what as whom (edit with visudo)'],
          ] },
          { t: 'p', v: 'The x in the second field of /etc/passwd means "the password hash is in /etc/shadow". Historically hashes were stored in passwd itself, which is world-readable, so anyone could copy them and crack them offline. Moving them to a root-only file was a major security improvement. In shadow, a hash beginning with $y$ or $6$ names the algorithm (yescrypt or SHA-512), and a ! or * means the password cannot be used to log in.' },
          { t: 'term', title: 'accounts', lines: [
            { k: 'cmd', v: 'id' },
            { k: 'out', v: 'uid=1000(alice) gid=1000(alice) groups=1000(alice),27(sudo),100(users)' },
            { k: 'cmd', v: 'grep alice /etc/passwd' },
            { k: 'out', v: 'alice:x:1000:1000:Alice,,,:/home/alice:/bin/bash' },
            { k: 'cmd', v: 'grep www-data /etc/passwd' },
            { k: 'out', v: 'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin' },
            { k: 'cmd', v: 'cat /etc/shadow' },
            { k: 'err', v: 'cat: /etc/shadow: Permission denied' },
            { k: 'cmd', v: 'sudo grep alice /etc/shadow | cut -c1-40' },
            { k: 'ok', v: 'alice:$y$j9T$...(hash truncated)' },
          ] },
          { t: 'h', v: 'sudo: borrowed power' },
          { t: 'p', v: "Logging in as root all day is dangerous: every typo and every compromised program gets full power. Instead you work as a normal user and use sudo to run single commands as root. Members of the sudo group (Debian/Ubuntu) are allowed to. sudo asks for your password, logs each use (see /var/log/auth.log), and can be limited to specific commands in /etc/sudoers." },
          { t: 'code', lang: 'bash', v: `sudo apt update              # run ONE command as root
sudo -l                      # list what you may run with sudo
sudo -u bob whoami           # run as another user instead of root
sudo !!                      # repeat the last command with sudo
su - bob                     # switch to another user (needs bob's password)
sudo visudo                  # the safe way to edit sudoers (syntax-checked)

# user management (root needed)
sudo adduser dana            # friendly: creates home, asks for password
sudo usermod -aG docker dana # ADD to a group (-a is essential!)
sudo passwd -l dana          # lock a password
sudo userdel -r dana         # delete user and home directory` },
          { t: 'note', kind: 'warn', v: 'usermod -G without -a replaces all supplementary groups, silently removing someone from sudo. Also avoid sudo for everything "just to make the error go away": running tools or editors as root creates root-owned files in your home, and a bug in that tool becomes a full-system compromise. Membership in groups like sudo, docker, or disk is effectively root access.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Inspect yourself', v: 'Run id and explain each number. Are you in the sudo group?' },
            { title: 'Read passwd fields', v: 'Run grep "^$USER:" /etc/passwd and label the seven colon-separated fields.' },
            { title: 'Count login-capable accounts', v: 'Run grep -vE "nologin|false" /etc/passwd | cut -d: -f1 to list accounts with real shells.' },
            { title: 'Test the guard rail', v: 'Try cat /etc/shadow, see it denied, then check sudo -l to see what you would be allowed to do. Do not change anything.' },
          ] },
          { t: 'quiz', q: 'What does the "x" in the password field of /etc/passwd mean?', options: ['The account is disabled', 'The password is empty', 'The password hash is stored in /etc/shadow', 'The user is root'], answer: 2, why: 'Modern systems keep hashes in /etc/shadow, which normal users cannot read, so passwd only holds a placeholder.' },
          { t: 'sources', v: [
            { label: 'man7.org: passwd(5), shadow(5), sudoers', url: 'https://man7.org/linux/man-pages/', note: 'File format definitions' },
            { label: 'Debian wiki', url: 'https://wiki.debian.org/', note: 'Sudo and user management pages' },
          ] },
        ],
      },
      {
        id: 'lx-08-permissions',
        title: 'L08. File permissions',
        mins: 20,
        icon: 'lock',
        blocks: [
          { t: 'p', v: 'Permissions are the main access-control system in Linux. Misconfigured ones (a world-writable script run by root, a readable private key) are among the most common real-world privilege escalation paths, so this is one of the most important lessons in the course.' },
          { t: 'badges', v: [{ icon: 'lock', label: 'rwx' }, { icon: 'code', label: 'Octal' }, { icon: 'key', label: 'chmod / chown' }, { icon: 'shield', label: 'umask' }, { icon: 'bug', label: 'setuid' }] },
          { t: 'visual', id: 'permissions', caption: 'Owner, group, others: three sets of read, write and execute bits.' },
          { t: 'h', v: 'Reading ls -l' },
          { t: 'code', lang: 'text', v: `-rwxr-x---  1  alice  devs  2048  Sep 30 10:00  deploy.sh
| |  |  |
| |  |  +-- others (everyone else): ---  no access
| |  +----- group  (devs):          r-x  read + execute
| +-------- owner  (alice):         rwx  read + write + execute
+---------- type: - file, d directory, l symlink` },
          { t: 'table', head: ['Bit', 'Octal', 'On a file', 'On a directory'], rows: [
            ['r', '4', 'Read contents', 'List names inside'],
            ['w', '2', 'Modify contents', 'Create, delete, rename entries inside'],
            ['x', '1', 'Run as a program', 'Enter (cd) and access items by name'],
          ] },
          { t: 'p', v: 'Add the digits for each class: rwx = 4+2+1 = 7, r-x = 5, r-- = 4. So 750 means owner rwx, group r-x, others nothing; 644 is the typical readable file; 600 is private. Deleting a file depends on write permission on the directory, not on the file itself.' },
          { t: 'h', v: 'chmod, chown, umask' },
          { t: 'code', lang: 'bash', v: `chmod 640 notes.txt        # octal: owner rw-, group r--, others ---
chmod u+x script.sh        # symbolic: add execute for the user (owner)
chmod go-rwx secret.txt    # remove all access for group and others
chmod a+r public.txt       # a = all
chmod -R 750 project/      # recursive (careful)

sudo chown bob file.txt        # change owner (root only)
sudo chown bob:devs file.txt   # owner and group together
chgrp devs file.txt            # change group (owner must be a member)

umask                      # show default mask, usually 0022
umask 077                  # new files private to you (this shell only)
chmod 600 ~/.ssh/id_ed25519 # SSH refuses keys readable by others` },
          { t: 'p', v: 'The umask is subtracted from the default permissions of new things: files start at 666 and directories at 777. With umask 022, new files become 644 and directories 755. With umask 077, files are 600 and directories 700.' },
          { t: 'term', title: 'permissions-lab', lines: [
            { k: 'cmd', v: 'touch ~/lab/run.sh && ls -l ~/lab/run.sh' },
            { k: 'out', v: '-rw-r--r-- 1 alice alice 0 Sep 30 10:40 /home/alice/lab/run.sh' },
            { k: 'cmd', v: '~/lab/run.sh' },
            { k: 'err', v: 'bash: /home/alice/lab/run.sh: Permission denied' },
            { k: 'cmd', v: 'chmod u+x ~/lab/run.sh && ls -l ~/lab/run.sh' },
            { k: 'ok', v: '-rwxr--r-- 1 alice alice 0 Sep 30 10:41 /home/alice/lab/run.sh' },
            { k: 'cmd', v: 'chmod 600 ~/lab/run.sh && stat -c "%a %U %n" ~/lab/run.sh' },
            { k: 'out', v: '600 alice /home/alice/lab/run.sh' },
            { k: 'cmd', v: 'ls -l /usr/bin/passwd' },
            { k: 'warn', v: '-rwsr-xr-x 1 root root 59976 Feb  6  2024 /usr/bin/passwd' },
          ] },
          { t: 'h', v: 'Special bits: setuid, setgid, sticky' },
          { t: 'table', head: ['Bit', 'Octal', 'Shown as', 'Effect'], rows: [
            ['setuid', '4000', 's in owner x slot', 'Program runs with the file owner\'s identity (passwd runs as root so you can change your own hash)'],
            ['setgid', '2000', 's in group x slot', 'Runs as the file group; on a directory, new files inherit the directory group'],
            ['sticky', '1000', 't in others x slot', 'In a shared directory, only the file owner (or root) can delete it, e.g. /tmp'],
          ] },
          { t: 'p', v: 'Setuid root programs are powerful and therefore a favourite attacker target: any bug or unsafe behaviour in one can become root. Defenders audit them regularly and keep the list as short as possible. A capital S or T means the bit is set but the execute bit underneath is not, which is usually a mistake.' },
          { t: 'code', lang: 'bash', v: `find / -perm -4000 -type f 2>/dev/null   # audit: list setuid files
find / -perm -2 -type f 2>/dev/null | head # world-writable files (suspicious)
ls -ld /tmp                                # drwxrwxrwt : note the sticky t
chmod 1777 shared/    # rwxrwxrwt directory for everyone, with sticky bit
chmod g+s project/    # new files inherit group of the directory` },
          { t: 'note', kind: 'warn', v: 'Never "fix" a permission error with chmod -R 777. It gives every user and every compromised service write access, and recursive changes to system or home directories can break SSH, sudo and package files. Find the real cause instead: who owns the file, which group needs access, and does the parent directory allow x? Use the smallest change that works, and avoid sudo chown -R with a mistyped path.' },
          { t: 'h', v: 'Try it' },
          { t: 'steps', v: [
            { title: 'Create and inspect', v: 'Run mkdir -p ~/lab/perm && cd ~/lab/perm && touch a.txt && ls -l a.txt. Write the octal value.' },
            { title: 'Change with both styles', v: 'Set chmod 640 a.txt, then chmod u=rw,g=,o= a.txt, then compare with stat -c "%a" a.txt.' },
            { title: 'Directory execute bit', v: 'mkdir d && touch d/f, then chmod -x d and try ls d and cat d/f. Restore with chmod 755 d.' },
            { title: 'Umask experiment', v: 'Run umask 077 && touch private.txt && mkdir privdir && ls -ld private.txt privdir. Open a new terminal to get your normal umask back.' },
          ] },
          { t: 'quiz', q: 'A file has mode 640. What can the group do?', options: ['Read and write', 'Read only', 'Execute only', 'Nothing'], answer: 1, why: '640 = owner 6 (rw-), group 4 (r--), others 0 (---). The group can only read.' },
          { t: 'sources', v: [
            { label: 'man7.org: chmod(1), chown(1), credentials(7)', url: 'https://man7.org/linux/man-pages/', note: 'Authoritative reference' },
            { label: 'GNU coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/', note: 'File permissions chapter' },
          ] },
        ],
      },
    ],
  },
]

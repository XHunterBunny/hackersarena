import type { Chapter } from './types'

export const linuxB: Chapter[] = [
  {
    title: '03 · The power tools',
    lessons: [
      {
        id: 'lx-09-pipes-redirection',
        title: 'L09. Pipes, redirection and streams',
        mins: 14,
        icon: 'repeat',
        blocks: [
          {
            t: 'p',
            v: 'Every Unix program is born with three open channels: one to read from, one to write results to, and one to complain on. Once you understand those channels, you can snap small programs together like Lego bricks. That is the whole philosophy of the shell, and it is why a handful of tiny tools can answer questions that would need a full application elsewhere.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'terminal', label: 'stdin / stdout / stderr' },
              { icon: 'repeat', label: 'pipes' },
              { icon: 'file', label: 'redirection' },
              { icon: 'zap', label: 'tee + xargs' },
            ],
          },
          { t: 'h', v: 'The three standard streams' },
          {
            t: 'table',
            head: ['Name', 'File descriptor', 'Default target', 'Purpose'],
            rows: [
              ['stdin', '0', 'keyboard', 'Input the program reads'],
              ['stdout', '1', 'terminal', 'Normal results'],
              ['stderr', '2', 'terminal', 'Errors and diagnostics'],
            ],
          },
          {
            t: 'p',
            v: 'A file descriptor (fd) is just a small integer the kernel hands a process for each open file, socket or pipe. The shell wires fds 0, 1 and 2 before your program starts, which means the program itself never needs to know whether its output lands on a screen, a file or another program.',
          },
          { t: 'visual', id: 'pipes', caption: 'Data flows left to right: each command reads stdin and writes stdout.' },
          { t: 'h', v: 'Redirection operators' },
          {
            t: 'code',
            lang: 'bash',
            v: `# overwrite a file with stdout (creates it if missing)
ls /etc > listing.txt

# append instead of overwrite
date >> listing.txt

# send only errors to a file; results still show on screen
find / -name "*.conf" 2> errors.txt

# send stdout and stderr to the same file (bash)
make &> build.log
# portable spelling of the same thing: order matters!
make > build.log 2>&1

# throw output away
noisy_command > /dev/null 2>&1

# feed a file into stdin
sort < names.txt

# here-string and here-document
grep root <<< "root:x:0:0"
cat <<EOF > note.txt
line one
line two
EOF`,
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'A single > truncates the target file to zero bytes before the command even runs. "sort data.txt > data.txt" destroys your data. Write to a new file, then mv it, or use sponge/sed -i. Setting "set -o noclobber" in bash makes > refuse to overwrite existing files.',
          },
          { t: 'h', v: 'Pipes, tee and xargs' },
          {
            t: 'p',
            v: 'A pipe (|) connects the stdout of the left command to the stdin of the right one through a small kernel buffer. Both commands run at the same time; the writer blocks when the buffer is full and the reader blocks when it is empty. That is why "yes | head -n 3" finishes instead of running forever: head exits, the pipe closes, and yes receives SIGPIPE.',
          },
          {
            t: 'list',
            v: [
              'tee copies stdin to both stdout and one or more files: handy to save an intermediate result while the pipeline continues. Use tee -a to append.',
              'sudo tee is the standard way to write a root-owned file from a pipeline, because "sudo echo x > /etc/file" fails: the redirection is done by YOUR shell, not by sudo.',
              'xargs turns lines on stdin into arguments for another command, for things that do not read stdin (rm, mv, chmod, grep -l).',
              'Use find ... -print0 | xargs -0 when filenames may contain spaces or newlines.',
            ],
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# save the raw list AND count it
ls /usr/bin | tee all-bins.txt | wc -l

# write to a protected file using sudo + tee
echo "vm.swappiness=10" | sudo tee /etc/sysctl.d/99-swap.conf

# safely delete old temp files (preview first with echo!)
find ~/tmp -name "*.tmp" -print0 | xargs -0 echo rm

# run up to 4 jobs in parallel, one argument each
ls *.log | xargs -n 1 -P 4 gzip`,
          },
          {
            t: 'term',
            title: 'Streams in action',
            lines: [
              { k: 'cmd', v: 'ls /nonexistent /etc/hostname' },
              { k: 'err', v: 'ls: cannot access \'/nonexistent\': No such file or directory' },
              { k: 'out', v: '/etc/hostname' },
              { k: 'cmd', v: 'ls /nonexistent /etc/hostname 2> /dev/null' },
              { k: 'out', v: '/etc/hostname' },
              { k: 'cmd', v: 'ls /nonexistent /etc/hostname > out.txt 2> err.txt' },
              { k: 'cmd', v: 'cat err.txt' },
              { k: 'err', v: 'ls: cannot access \'/nonexistent\': No such file or directory' },
              { k: 'ok', v: 'stdout and stderr were separated into two files' },
            ],
          },
          {
            t: 'note',
            kind: 'tip',
            v: 'Order matters in "cmd > f 2>&1" : first stdout is pointed at f, then stderr is pointed at wherever stdout now goes. Reverse it ("2>&1 > f") and stderr still goes to the terminal.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Make a sandbox', v: 'mkdir -p ~/lab09 && cd ~/lab09' },
              { title: 'Split the streams', v: 'Run: ls /etc /nope > good.txt 2> bad.txt and read both files with cat.' },
              { title: 'Build a pipeline', v: 'Run: ls /usr/bin | sort -r | head -n 5 | tee top5.txt' },
              { title: 'Use xargs safely', v: 'Run: touch a.tmp b.tmp "c d.tmp" then find . -name "*.tmp" -print0 | xargs -0 ls -l' },
            ],
          },
          {
            t: 'quiz',
            q: 'Which command stores ONLY error messages in err.log while normal output still prints to the screen?',
            options: ['cmd > err.log', 'cmd 2> err.log', 'cmd | err.log', 'cmd < err.log'],
            answer: 1,
            why: 'File descriptor 2 is stderr, so 2> redirects just that stream. > alone redirects fd 1 (stdout).',
          },
          {
            t: 'sources',
            v: [
              { label: 'Bash manual: Redirections', url: 'https://www.gnu.org/software/bash/manual/', note: 'Exact rules for all redirection operators.' },
              { label: 'man7.org Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'See pipe(7), tee(1), xargs(1).' },
            ],
          },
        ],
      },
      {
        id: 'lx-10-text-processing',
        title: 'L10. Text processing: cut, sort, uniq, wc, tr, sed, awk',
        mins: 18,
        icon: 'search',
        blocks: [
          {
            t: 'p',
            v: 'Logs, configs, CSV exports and command output are all just text, and Linux ships a toolbox built to slice it. Learn a small set of filters and you can summarize a 2 GB log in one line. In security work this is daily bread: who failed to log in, which IPs hit a server most, which users exist on a box.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'search', label: 'grep / cut' },
              { icon: 'layers', label: 'sort | uniq -c' },
              { icon: 'code', label: 'sed' },
              { icon: 'terminal', label: 'awk' },
            ],
          },
          {
            t: 'cards',
            v: [
              { icon: 'layers', title: 'cut', v: 'Extract columns by delimiter (-d) and field (-f) or by character position (-c).' },
              { icon: 'repeat', title: 'sort / uniq', v: 'sort orders lines; uniq collapses ADJACENT duplicates, so always sort first. uniq -c counts.' },
              { icon: 'code', title: 'tr / wc', v: 'tr translates or deletes characters; wc counts lines (-l), words (-w) and bytes (-c).' },
              { icon: 'terminal', title: 'sed / awk', v: 'sed edits streams with s/old/new/; awk treats each line as fields and can calculate.' },
            ],
          },
          { t: 'h', v: 'A log to practice on' },
          {
            t: 'code',
            lang: 'bash',
            v: `# create a small fake auth log in your home directory
cat > ~/auth.log <<'EOF'
Sep 30 10:01:12 web sshd[811]: Failed password for root from 203.0.113.9 port 40122 ssh2
Sep 30 10:01:15 web sshd[811]: Failed password for root from 203.0.113.9 port 40124 ssh2
Sep 30 10:02:40 web sshd[822]: Accepted publickey for alice from 198.51.100.4 port 51000 ssh2
Sep 30 10:03:02 web sshd[830]: Failed password for invalid user admin from 192.0.2.77 port 33210 ssh2
Sep 30 10:03:05 web sshd[830]: Failed password for invalid user admin from 192.0.2.77 port 33212 ssh2
Sep 30 10:03:09 web sshd[830]: Failed password for root from 203.0.113.9 port 40130 ssh2
EOF`,
          },
          { t: 'h', v: 'The classic top-N pipeline' },
          {
            t: 'code',
            lang: 'bash',
            v: `# which source IPs failed most often?
grep "Failed password" ~/auth.log \\
  | awk '{print $(NF-3)}' \\
  | sort | uniq -c | sort -rn | head

# users from /etc/passwd with a real login shell
cut -d: -f1,7 /etc/passwd | grep -v nologin

# sed: replace text, delete lines, print a range
sed 's/Failed/FAIL/' ~/auth.log
sed '/Accepted/d' ~/auth.log
sed -n '2,4p' ~/auth.log
sed -i.bak 's/web/prod-web/g' ~/auth.log   # edit in place, keep a backup

# tr: uppercase, squeeze spaces, delete digits
echo "hello   world 42" | tr 'a-z' 'A-Z'
echo "hello   world 42" | tr -s ' '
echo "hello   world 42" | tr -d '0-9'

# awk: sum a column, conditional print, custom separator
awk -F: '$3 >= 1000 {print $1, $3}' /etc/passwd
awk '/Failed/ {n++} END {print n " failures"}' ~/auth.log`,
          },
          {
            t: 'term',
            title: 'Top offenders',
            lines: [
              { k: 'cmd', v: 'grep "Failed password" ~/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -rn' },
              { k: 'out', v: '      3 203.0.113.9' },
              { k: 'out', v: '      2 192.0.2.77' },
              { k: 'cmd', v: 'grep -c Accepted ~/auth.log' },
              { k: 'ok', v: '1' },
              { k: 'cmd', v: 'wc -l ~/auth.log' },
              { k: 'out', v: '6 /home/alice/auth.log' },
              { k: 'cmd', v: 'grep "invalid user" ~/auth.log | wc -l' },
              { k: 'warn', v: '2   # someone is guessing usernames' },
            ],
          },
          {
            t: 'table',
            head: ['Flag', 'Tool', 'Meaning'],
            rows: [
              ['-n', 'sort', 'numeric sort (10 after 9, not after 1)'],
              ['-r', 'sort', 'reverse order'],
              ['-k2', 'sort', 'sort by the 2nd field'],
              ['-u', 'sort', 'unique lines only'],
              ['-c', 'uniq', 'prefix lines with count'],
              ['-F:', 'awk', 'use colon as field separator'],
              ['-n + p', 'sed', 'print only matched lines'],
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'sed -i rewrites the file in place with no undo. Always pass a backup suffix (-i.bak) until you trust your expression, and test first without -i. Also remember that sort without -n compares text: "100" sorts before "9".',
          },
          {
            t: 'note',
            kind: 'info',
            v: 'Set LC_ALL=C before sort for fast, predictable byte-order sorting on huge files. Locale-aware sorting can reorder upper and lower case in surprising ways.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Create the log', v: 'Paste the heredoc above so ~/auth.log exists.' },
              { title: 'Count failures per user', v: 'Try: grep Failed ~/auth.log | awk \'{print $9}\' | sort | uniq -c. Why does "invalid" appear? Adjust the field number.' },
              { title: 'Mask the IPs', v: 'Use sed -E \'s/[0-9]+\\.[0-9]+\\.[0-9]+\\.[0-9]+/x.x.x.x/\' ~/auth.log' },
              { title: 'Make a report', v: 'Combine grep, sort, uniq and head into one pipeline and save it with tee top.txt.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Why must you run sort before uniq -c?',
            options: [
              'uniq only works on numbers',
              'uniq only collapses duplicates that are next to each other',
              'sort compresses the file',
              'uniq cannot read pipes',
            ],
            answer: 1,
            why: 'uniq compares each line only with the previous one. Sorting brings identical lines together so counts are correct.',
          },
          {
            t: 'sources',
            v: [
              { label: 'GNU coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/', note: 'cut, sort, uniq, wc, tr.' },
              { label: 'GNU sed manual', url: 'https://www.gnu.org/software/sed/manual/', note: 'Full sed command reference.' },
              { label: 'GNU awk manual', url: 'https://www.gnu.org/software/gawk/manual/', note: 'The gawk user guide.' },
            ],
          },
        ],
      },
      {
        id: 'lx-11-editors',
        title: 'L11. Editing in the terminal: nano and vim',
        mins: 13,
        icon: 'code',
        blocks: [
          {
            t: 'p',
            v: 'Sooner or later you will SSH into a server with no graphical desktop and need to change a config file. Two editors will be there: nano, which is friendly, and vi/vim, which is nearly everywhere and famously confusing on first contact. You only need a small core of each to be productive.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'file', label: 'nano' },
              { icon: 'code', label: 'vim modes' },
              { icon: 'key', label: 'survival keys' },
              { icon: 'lock', label: 'sudoedit' },
            ],
          },
          { t: 'h', v: 'nano: the friendly one' },
          {
            t: 'p',
            v: 'nano shows its shortcuts at the bottom. The caret ^ means Ctrl and M- means Alt. You type normally, and commands are Ctrl combos.',
          },
          {
            t: 'table',
            head: ['Keys', 'Action'],
            rows: [
              ['Ctrl+O then Enter', 'Write out (save)'],
              ['Ctrl+X', 'Exit (prompts to save if modified)'],
              ['Ctrl+W', 'Search'],
              ['Ctrl+K / Ctrl+U', 'Cut line / paste line'],
              ['Ctrl+_', 'Go to line number'],
              ['Alt+U', 'Undo'],
            ],
          },
          { t: 'h', v: 'vim: think in modes' },
          {
            t: 'p',
            v: 'Vim is modal: the same key does different things depending on the mode. Normal mode (default) treats keys as commands. Insert mode types text. Command-line mode (after pressing colon) runs things like save and quit. Almost every beginner panic comes from typing in normal mode. The rescue is always the same: press Esc, then decide.',
          },
          {
            t: 'table',
            head: ['Key', 'Mode / effect'],
            rows: [
              ['i / a', 'Insert before / after the cursor'],
              ['o', 'Open a new line below and insert'],
              ['Esc', 'Return to normal mode'],
              ['h j k l', 'Left, down, up, right'],
              ['dd / yy / p', 'Delete line / copy line / paste'],
              ['u / Ctrl+r', 'Undo / redo'],
              ['/word then n', 'Search forward, next match'],
              [':w  :q  :wq', 'Save, quit, save and quit'],
              [':q!', 'Quit and discard changes'],
              [':set number', 'Show line numbers'],
            ],
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# nano: open (or create) a file
nano ~/notes.txt

# vim has a built-in interactive tutorial, 30 minutes, well worth it
vimtutor

# edit a root-owned file safely: works on a temp copy, then installs it
sudoedit /etc/hosts
# or choose your editor system wide
sudo update-alternatives --config editor
export EDITOR=nano          # used by git, crontab -e, visudo`,
          },
          {
            t: 'term',
            title: 'Surviving vim',
            lines: [
              { k: 'cmd', v: 'vim ~/notes.txt' },
              { k: 'out', v: '(screen fills with ~ on empty lines)' },
              { k: 'out', v: 'press i  ->  -- INSERT --  appears at the bottom' },
              { k: 'out', v: 'type: hello from vim' },
              { k: 'out', v: 'press Esc, then type :wq and Enter' },
              { k: 'ok', v: '"notes.txt" [New] 1L, 15B written' },
              { k: 'warn', v: 'stuck with a swap-file message? another vim may have it open' },
              { k: 'err', v: 'E37: No write since last change (add ! to override)' },
              { k: 'ok', v: 'fix: :w to save, or :q! to throw away edits' },
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Edit system files with care. A typo in /etc/sudoers, /etc/fstab or sshd_config can lock you out. Use visudo for sudoers (it syntax-checks), keep a backup with cp file file.bak, and keep a second session open until you verify.',
          },
          {
            t: 'note',
            kind: 'tip',
            v: 'Inside vim, :w !sudo tee % saves a file you forgot to open with sudo. Better habit: use sudoedit from the start.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Nano warm-up', v: 'Run nano ~/todo.txt, type three lines, press Ctrl+O, Enter, then Ctrl+X.' },
              { title: 'Vim round trip', v: 'Run vim ~/todo.txt, press G to jump to the end, o to add a line, type text, Esc, then :wq.' },
              { title: 'Practice dd and u', v: 'In vim delete a line with dd, undo with u, paste a copy with yy then p.' },
              { title: 'Search and replace', v: 'Try :%s/old/new/g to replace everywhere in the file, and :q! if you regret it.' },
            ],
          },
          {
            t: 'quiz',
            q: 'You opened vim, typed some text and nothing happens as expected, keys seem to run commands. What mode are you in and how do you type text?',
            options: [
              'Command-line mode; press Enter',
              'Insert mode; press Ctrl+C',
              'Normal mode; press i to enter insert mode',
              'Visual mode; press q',
            ],
            answer: 2,
            why: 'Vim starts in normal mode where keys are commands. Press i (or a, o) to insert text and Esc to come back.',
          },
          {
            t: 'sources',
            v: [
              { label: 'man7.org Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'Look up sudoedit via sudo(8) and editor conventions.' },
              { label: 'TLDP Introduction to Linux', url: 'https://tldp.org/LDP/intro-linux/html/', note: 'Classic beginner text on editors and the shell.' },
            ],
          },
        ],
      },
      {
        id: 'lx-12-processes',
        title: 'L12. Processes and jobs',
        mins: 16,
        icon: 'cpu',
        blocks: [
          {
            t: 'p',
            v: 'A program on disk is inert. When you run it, the kernel creates a process: an isolated running instance with a process ID (PID), an owner, memory, open files and a state. Managing processes, seeing what is running, stopping what misbehaves and spotting what should not be there, is core sysadmin and incident-response skill.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'cpu', label: 'ps / top / htop' },
              { icon: 'bell', label: 'signals' },
              { icon: 'zap', label: 'fg / bg / jobs' },
              { icon: 'eye', label: '/proc' },
            ],
          },
          { t: 'visual', id: 'process-states', caption: 'A process moves between running, sleeping, stopped and zombie states.' },
          {
            t: 'p',
            v: 'Every process has a parent (PPID). PID 1 (systemd on modern Debian/Ubuntu) is the ancestor of everything. Processes are created with fork() then replaced with a new program by exec(). A zombie (state Z) is a finished child whose parent has not yet collected its exit status; it uses no CPU and disappears when the parent reaps it or dies.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# every process, full format (BSD style and POSIX style)
ps aux
ps -ef

# a tree shows parent/child relationships
ps -ejH        # or: pstree -p

# find by name, get only PIDs
pgrep -a sshd
pidof sshd

# live view: sort with P (cpu) M (memory), k to kill, q to quit
top
htop            # friendlier, install with: sudo apt install htop

# what is the process doing? files, sockets, working dir
ls -l /proc/$$/cwd /proc/$$/exe
cat /proc/$$/status | head
sudo lsof -p 1234 | head`,
          },
          {
            t: 'term',
            title: 'Reading ps aux',
            lines: [
              { k: 'cmd', v: 'ps aux --sort=-%mem | head -n 5' },
              { k: 'out', v: 'USER   PID %CPU %MEM    VSZ   RSS TTY  STAT START  TIME COMMAND' },
              { k: 'out', v: 'mysql  911  1.2  8.4 1830220 343120 ?   Ssl  09:10  0:42 /usr/sbin/mysqld' },
              { k: 'out', v: 'alice 2210  0.3  3.1  980440 126800 ?   Sl   09:15  0:11 /usr/bin/firefox' },
              { k: 'out', v: 'root     1  0.0  0.3  167408  12040 ?   Ss   09:09  0:03 /sbin/init' },
              { k: 'cmd', v: 'ps -o pid,stat,cmd -p 4321' },
              { k: 'warn', v: ' 4321 Z+   [worker] <defunct>' },
              { k: 'ok', v: 'STAT Z means zombie: the parent must reap it, you cannot kill it directly' },
            ],
          },
          { t: 'h', v: 'Signals: how you talk to a process' },
          {
            t: 'table',
            head: ['Signal', 'Number', 'Meaning', 'Catchable?'],
            rows: [
              ['SIGHUP', '1', 'Terminal closed; many daemons reload config', 'yes'],
              ['SIGINT', '2', 'Interrupt (Ctrl+C)', 'yes'],
              ['SIGTERM', '15', 'Polite request to terminate (default of kill)', 'yes'],
              ['SIGKILL', '9', 'Kernel removes it immediately', 'no'],
              ['SIGSTOP', '19', 'Pause (cannot be caught)', 'no'],
              ['SIGTSTP', '20', 'Suspend from keyboard (Ctrl+Z)', 'yes'],
              ['SIGCONT', '18', 'Resume a stopped process', 'yes'],
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'kill -9 gives the process no chance to flush buffers, close files or remove lock files, so it can corrupt data. Escalate in order: SIGTERM, wait a few seconds, then SIGKILL only as a last resort. Double-check the PID: killing PID 1 or the wrong database is a bad day.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# politely ask, then force
kill 4321            # sends SIGTERM
kill -HUP 911        # ask for config reload
kill -9 4321         # last resort
pkill -f "python3 slow.py"   # match on full command line

# job control in the current shell
sleep 300            # then press Ctrl+Z to suspend it
jobs                 # list shell jobs
bg %1                # continue in background
fg %1                # bring back to foreground
sleep 500 &          # start directly in background
nohup ./long.sh &    # survive closing the terminal

# priority: -20 (greedy) to 19 (nice); only root may go negative
nice -n 10 tar czf backup.tgz ~/docs
renice -n 5 -p 4321`,
          },
          {
            t: 'note',
            kind: 'info',
            v: '/proc is a virtual filesystem: directories named by PID that expose live kernel data. /proc/PID/cmdline, /proc/PID/environ and /proc/PID/fd are favorite places for forensics. A miner hiding as [kworker] can often be spotted because its /proc/PID/exe points to a file in /tmp.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Start a harmless process', v: 'Run sleep 600 & and note the PID printed.' },
              { title: 'Inspect it', v: 'ps -o pid,ppid,stat,ni,cmd -p PID and ls -l /proc/PID/exe' },
              { title: 'Stop and resume', v: 'kill -STOP PID, check STAT shows T, then kill -CONT PID.' },
              { title: 'End it politely', v: 'kill PID, then run jobs to confirm it finished.' },
            ],
          },
          {
            t: 'quiz',
            q: 'A process ignores kill PID after ten seconds. What is the correct next escalation?',
            options: [
              'Reboot immediately',
              'Send SIGHUP again forever',
              'Check what it is doing, then kill -9 PID as a last resort',
              'Use nice to lower its priority',
            ],
            answer: 2,
            why: 'SIGTERM is the graceful default. If it will not exit, SIGKILL cannot be blocked, but it skips cleanup, so investigate first.',
          },
          {
            t: 'sources',
            v: [
              { label: 'man7.org: signal(7), proc(5)', url: 'https://man7.org/linux/man-pages/', note: 'Authoritative signal and /proc documentation.' },
              { label: 'TLDP Introduction to Linux', url: 'https://tldp.org/LDP/intro-linux/html/', note: 'Processes chapter for beginners.' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: '04 · Running a system',
    lessons: [
      {
        id: 'lx-13-packages',
        title: 'L13. Package management with apt and dpkg',
        mins: 15,
        icon: 'layers',
        blocks: [
          {
            t: 'p',
            v: 'On Linux you rarely download an installer from a website. Software lives in repositories, signed collections of packages that a package manager installs, upgrades and removes while tracking dependencies. This is a big security advantage: one trusted update channel patches everything on the machine.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'layers', label: 'apt' },
              { icon: 'file', label: 'dpkg' },
              { icon: 'lock', label: 'signed repos' },
              { icon: 'upload', label: 'updates' },
            ],
          },
          { t: 'visual', id: 'package-flow', caption: 'From repository index to a verified package installed on disk.' },
          {
            t: 'p',
            v: 'There are two layers. dpkg is the low-level tool that unpacks a single .deb file and records it in its database, but knows nothing about downloading or dependencies. apt sits on top: it reads package indexes, resolves dependencies, downloads, verifies signatures, then calls dpkg. The index files are refreshed by apt update; the actual installed programs change only with install or upgrade.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# refresh the index (does NOT upgrade anything)
sudo apt update
# apply available upgrades
sudo apt upgrade
# search, inspect, install
apt search nmap
apt show nmap
sudo apt install nmap
# see what is installed and from where
apt list --installed | grep -i nmap
apt policy nmap
# remove, keeping config vs wiping it
sudo apt remove nmap
sudo apt purge nmap
sudo apt autoremove          # remove unneeded dependencies
# low-level dpkg queries
dpkg -l | grep ssh           # installed packages
dpkg -L openssh-client       # files a package installed
dpkg -S /usr/bin/ssh         # which package owns a file
sudo dpkg -i ./local.deb     # install a local .deb (no deps!)
sudo apt -f install          # repair broken dependencies`,
          },
          {
            t: 'term',
            title: 'apt update and install',
            lines: [
              { k: 'cmd', v: 'sudo apt update' },
              { k: 'out', v: 'Get:1 http://deb.debian.org/debian bookworm InRelease [151 kB]' },
              { k: 'out', v: 'Get:2 http://security.debian.org/debian-security bookworm-security InRelease [48 kB]' },
              { k: 'ok', v: 'Fetched 199 kB in 1s. 14 packages can be upgraded. Run \'apt list --upgradable\'.' },
              { k: 'cmd', v: 'sudo apt install -y tree' },
              { k: 'out', v: 'The following NEW packages will be installed: tree' },
              { k: 'out', v: 'Unpacking tree (2.1.0-1) ...' },
              { k: 'ok', v: 'Setting up tree (2.1.0-1) ...' },
              { k: 'err', v: 'E: Unable to locate package treee   # typo: apt never guesses' },
            ],
          },
          { t: 'h', v: 'Same job, different distro' },
          {
            t: 'table',
            head: ['Task', 'Debian / Ubuntu', 'Fedora / RHEL', 'Arch'],
            rows: [
              ['Refresh index', 'apt update', 'dnf makecache', 'pacman -Sy (avoid alone)'],
              ['Upgrade all', 'apt upgrade', 'dnf upgrade', 'pacman -Syu'],
              ['Install', 'apt install pkg', 'dnf install pkg', 'pacman -S pkg'],
              ['Remove', 'apt remove pkg', 'dnf remove pkg', 'pacman -R pkg'],
              ['Search', 'apt search x', 'dnf search x', 'pacman -Ss x'],
              ['Who owns file', 'dpkg -S path', 'rpm -qf path', 'pacman -Qo path'],
              ['Low-level file', 'dpkg -i x.deb', 'rpm -i x.rpm', 'pacman -U x.pkg.tar.zst'],
            ],
          },
          { t: 'h', v: 'Repositories and trust' },
          {
            t: 'p',
            v: 'Repository lists live in /etc/apt/sources.list and /etc/apt/sources.list.d/. Each repo publishes a signed Release file containing hashes of its indexes, and the indexes contain hashes of every package. apt checks the signature against a trusted public key, then each hash, so a tampered mirror or a man-in-the-middle cannot slip in a modified package. Third-party repos need their own key; store it in a dedicated keyring file and scope it to that one repo with signed-by, instead of trusting it globally.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# example third-party repo entry with a scoped key (illustrative names)
# /etc/apt/sources.list.d/example.list
# deb [signed-by=/usr/share/keyrings/example.gpg] https://repo.example.org/apt stable main

# verify a downloaded package's integrity against the installed db
sudo apt install debsums
sudo debsums -s              # silently report changed files

# automatic security updates
sudo apt install unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades`,
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Never pipe a random script into sudo bash, and do not use apt-key add or blindly say yes to unsigned repositories. apt remove/purge can also take dependent packages with it: read the list of packages to be REMOVED before you press Y, and never purge core packages such as libc6 or systemd.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Refresh and review', v: 'sudo apt update then apt list --upgradable to see what is pending.' },
              { title: 'Install a small tool', v: 'sudo apt install tree cowsay and check them with which tree.' },
              { title: 'Trace ownership', v: 'dpkg -S $(which tree) and dpkg -L tree.' },
              { title: 'Clean up', v: 'sudo apt purge cowsay && sudo apt autoremove, reading the summary before confirming.' },
            ],
          },
          {
            t: 'quiz',
            q: 'What does "sudo apt update" actually do?',
            options: [
              'Upgrades every installed package',
              'Downloads fresh package indexes from the configured repositories',
              'Removes unused packages',
              'Installs security patches only',
            ],
            answer: 1,
            why: 'update only refreshes the list of available packages and versions. upgrade is the command that changes installed software.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Debian Wiki', url: 'https://wiki.debian.org/', note: 'See SecureApt, SourcesList and apt pages.' },
              { label: 'man7.org Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'Base system references.' },
            ],
          },
        ],
      },
      {
        id: 'lx-14-systemd',
        title: 'L14. systemd services and journalctl',
        mins: 15,
        icon: 'server',
        blocks: [
          {
            t: 'p',
            v: 'Services such as web servers, SSH and databases run in the background as daemons. On nearly every modern distribution they are supervised by systemd, the init system that runs as PID 1. It starts services at boot in dependency order, restarts them when they crash, and collects their logs in a central journal.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'server', label: 'systemctl' },
              { icon: 'file', label: 'unit files' },
              { icon: 'book', label: 'journalctl' },
              { icon: 'flag', label: 'boot targets' },
            ],
          },
          {
            t: 'table',
            head: ['Command', 'What it does'],
            rows: [
              ['systemctl status ssh', 'State, PID, recent log lines'],
              ['systemctl start|stop|restart ssh', 'Change state right now'],
              ['systemctl reload ssh', 'Re-read config without dropping connections (if supported)'],
              ['systemctl enable ssh', 'Start automatically at boot'],
              ['systemctl disable ssh', 'Do not start at boot'],
              ['systemctl enable --now ssh', 'Enable and start in one step'],
              ['systemctl is-active / is-enabled', 'Script-friendly checks'],
              ['systemctl list-units --failed', 'What is broken?'],
            ],
          },
          {
            t: 'note',
            kind: 'info',
            v: 'Start/stop and enable/disable are independent. A service can be running but disabled (gone after reboot) or enabled but currently stopped. Mixing them up is the most common beginner confusion.',
          },
          { t: 'h', v: 'Anatomy of a unit file' },
          {
            t: 'p',
            v: 'A unit is a small INI-style text file. Packages ship theirs in /usr/lib/systemd/system/; your own and your overrides go in /etc/systemd/system/, which takes priority. After editing, run systemctl daemon-reload so systemd re-reads the files.',
          },
          {
            t: 'code',
            lang: 'ini',
            v: `# /etc/systemd/system/hello.service
[Unit]
Description=Tiny demo web server
After=network.target

[Service]
# run as an unprivileged user, never root without a reason
User=nobody
ExecStart=/usr/bin/python3 -m http.server 8080 --directory /srv/demo
Restart=on-failure
RestartSec=3
# hardening options, cheap and effective
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target`,
          },
          {
            t: 'code',
            lang: 'bash',
            v: `sudo mkdir -p /srv/demo && echo hi | sudo tee /srv/demo/index.html
sudo systemctl daemon-reload
sudo systemctl enable --now hello.service
systemctl status hello.service

# logs: follow, filter by unit, time, priority
journalctl -u hello.service -f
journalctl -u ssh --since "1 hour ago"
journalctl -p err -b            # errors since this boot
journalctl -b -1                # previous boot
journalctl --disk-usage

# review how much hardening a unit has
systemd-analyze security hello.service`,
          },
          {
            t: 'term',
            title: 'Checking a service',
            lines: [
              { k: 'cmd', v: 'systemctl status hello.service' },
              { k: 'ok', v: '● hello.service - Tiny demo web server' },
              { k: 'out', v: '     Loaded: loaded (/etc/systemd/system/hello.service; enabled)' },
              { k: 'ok', v: '     Active: active (running) since Tue 2026-09-30 10:12:44 UTC; 8s ago' },
              { k: 'out', v: '   Main PID: 2891 (python3)' },
              { k: 'cmd', v: 'sudo systemctl stop hello && journalctl -u hello -n 2 --no-pager' },
              { k: 'out', v: 'Sep 30 10:13:10 web systemd[1]: Stopping hello.service...' },
              { k: 'warn', v: 'Sep 30 10:13:10 web systemd[1]: hello.service: Deactivated successfully.' },
              { k: 'err', v: 'Failed to start foo.service: Unit foo.service not found.' },
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Do not edit files under /usr/lib/systemd/system/ directly, package updates overwrite them. Use "sudo systemctl edit ssh" to create a drop-in override. Be careful disabling or stopping ssh on a remote machine: you will cut your own connection and may not get back in.',
          },
          {
            t: 'p',
            v: 'Targets are groups of units that define a system state, like the old runlevels. multi-user.target is a text-mode server; graphical.target adds a desktop. Check the default with systemctl get-default. The journal is binary; journalctl reads it. Logs persist across reboots only if /var/log/journal exists.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Look around', v: 'systemctl list-units --type=service --state=running and systemctl --failed.' },
              { title: 'Read logs', v: 'journalctl -b -p warning --no-pager | tail -n 20' },
              { title: 'Create the demo unit', v: 'Use a throwaway VM, create the hello.service above, then daemon-reload and enable --now.' },
              { title: 'Test the restart policy', v: 'Find the PID with systemctl status, kill it, and watch systemd bring it back in 3 seconds.' },
            ],
          },
          {
            t: 'quiz',
            q: 'You changed a unit file in /etc/systemd/system. What must you run before restarting the service?',
            options: ['systemctl reboot', 'systemctl daemon-reload', 'journalctl --flush', 'systemctl mask'],
            answer: 1,
            why: 'systemd caches unit definitions. daemon-reload makes it re-read them so the restart uses your changes.',
          },
          {
            t: 'sources',
            v: [
              { label: 'systemd documentation', url: 'https://www.freedesktop.org/software/systemd/man/latest/', note: 'systemctl, systemd.service, journalctl man pages.' },
            ],
          },
        ],
      },
      {
        id: 'lx-15-networking',
        title: 'L15. Networking from the terminal',
        mins: 17,
        icon: 'network',
        blocks: [
          {
            t: 'p',
            v: 'When something cannot connect, guessing wastes hours. A few commands let you check each layer in turn: is the interface up, does it have an address, can you reach the gateway, does name resolution work, is the remote port open, does the application answer. Work from the bottom up.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'network', label: 'ip' },
              { icon: 'eye', label: 'ss' },
              { icon: 'globe', label: 'dig / curl' },
              { icon: 'map', label: 'traceroute' },
            ],
          },
          { t: 'visual', id: 'net-stack', caption: 'Troubleshoot layer by layer: link, IP, routing, DNS, transport, application.' },
          {
            t: 'table',
            head: ['Layer question', 'Tool', 'Example'],
            rows: [
              ['Is my interface up and addressed?', 'ip addr', 'ip -br addr'],
              ['Where does traffic leave?', 'ip route', 'ip route show default'],
              ['Who is on my LAN?', 'ip neigh', 'ip neigh show'],
              ['Is the host alive?', 'ping', 'ping -c 4 1.1.1.1'],
              ['Which path do packets take?', 'traceroute / mtr', 'traceroute example.com'],
              ['Does DNS answer?', 'dig', 'dig +short example.com'],
              ['What am I listening on?', 'ss', 'ss -tulpn'],
              ['Does the web app answer?', 'curl', 'curl -I https://example.com'],
            ],
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# addresses, brief and readable
ip -br addr
ip route show default

# listening sockets: t=tcp u=udp l=listening p=process n=numeric
sudo ss -tulpn
# established connections to port 443
ss -tn state established '( dport = :443 )'

# reachability and path
ping -c 4 1.1.1.1
traceroute -n example.com       # or: tracepath example.com

# DNS: ask a specific server, pick record types
dig example.com A +short
dig @1.1.1.1 example.com MX
dig -x 8.8.8.8 +short           # reverse lookup

# HTTP from the terminal
curl -I https://example.com               # headers only
curl -sS -o /dev/null -w "%{http_code} %{time_total}s\\n" https://example.com
curl -v https://example.com 2>&1 | head -n 20   # see TLS + request`,
          },
          {
            t: 'term',
            title: 'Layer-by-layer diagnosis',
            lines: [
              { k: 'cmd', v: 'ip -br addr' },
              { k: 'out', v: 'lo     UNKNOWN  127.0.0.1/8' },
              { k: 'ok', v: 'eth0   UP       192.168.1.23/24' },
              { k: 'cmd', v: 'ping -c 2 192.168.1.1' },
              { k: 'ok', v: '2 packets transmitted, 2 received, 0% packet loss' },
              { k: 'cmd', v: 'ping -c 2 example.com' },
              { k: 'err', v: 'ping: example.com: Temporary failure in name resolution' },
              { k: 'warn', v: 'IP works but DNS fails: check /etc/resolv.conf' },
              { k: 'cmd', v: 'ping -c 1 1.1.1.1' },
              { k: 'ok', v: '1 packets transmitted, 1 received' },
            ],
          },
          { t: 'h', v: 'Name resolution files' },
          {
            t: 'list',
            v: [
              '/etc/hosts: static name to IP mappings checked first (per /etc/nsswitch.conf). Great for testing, and a favorite place for malware to redirect domains, so review it.',
              '/etc/resolv.conf: which DNS servers to ask. On systemd systems it is often a symlink to a stub resolver at 127.0.0.53; use resolvectl status to see the real upstream servers.',
              '/etc/nsswitch.conf: the order of lookup sources, for example "hosts: files dns".',
              'Ports below 1024 are privileged. ss -tulpn showing 0.0.0.0:PORT means exposed to all interfaces; 127.0.0.1:PORT means local only.',
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Changes made with ip addr add or ip link set are temporary and disappear at reboot; persistent settings live in netplan, NetworkManager or /etc/network/interfaces. Bringing down your only interface over SSH drops you immediately. Only scan or probe hosts you own or have permission to test.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Map yourself', v: 'Run ip -br addr and ip route show default. Write down your IP and gateway.' },
              { title: 'Test each layer', v: 'ping your gateway, then ping 1.1.1.1, then ping example.com.' },
              { title: 'Inspect DNS', v: 'dig +short example.com, then dig +trace example.com to watch the chain from the root.' },
              { title: 'Audit listeners', v: 'sudo ss -tulpn and identify every program that accepts connections. Anything you cannot explain deserves a look.' },
            ],
          },
          {
            t: 'quiz',
            q: 'ping 1.1.1.1 works but ping example.com fails with "Temporary failure in name resolution". What is the most likely problem?',
            options: ['The cable is unplugged', 'No default route', 'DNS resolution is broken', 'The firewall blocks ICMP'],
            answer: 2,
            why: 'Reaching a raw IP proves link, addressing and routing are fine. Only the name to IP lookup fails, so check resolv.conf and the resolver.',
          },
          {
            t: 'sources',
            v: [
              { label: 'man7.org Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'ip(8), ss(8), hosts(5), resolv.conf(5).' },
              { label: 'TLDP Introduction to Linux', url: 'https://tldp.org/LDP/intro-linux/html/', note: 'Networking basics.' },
            ],
          },
        ],
      },
      {
        id: 'lx-16-ssh',
        title: 'L16. SSH: keys, config and safe servers',
        mins: 18,
        icon: 'key',
        blocks: [
          {
            t: 'p',
            v: 'SSH (Secure Shell) gives you an encrypted login to a remote machine, and also file transfer and port forwarding, over a single port (22 by default). It replaced telnet and rsh, which sent passwords in plain text. It is also the most attacked service on the internet, so configuring it well is one of the highest-value security habits you can build.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'key', label: 'key pairs' },
              { icon: 'lock', label: 'ssh-agent' },
              { icon: 'upload', label: 'scp / rsync' },
              { icon: 'shield', label: 'hardening' },
            ],
          },
          { t: 'h', v: 'Connecting and trusting the host' },
          {
            t: 'p',
            v: 'On first connection SSH shows the server host key fingerprint and asks you to confirm it. You are checking that you are talking to the real server and not an impostor. The accepted key is stored in ~/.ssh/known_hosts, and if it later changes you get a loud warning: take that seriously, it can mean a man-in-the-middle or simply a reinstalled server.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# basic connection (user, host, optional port)
ssh alice@192.0.2.10
ssh -p 2222 alice@server.example.org

# run one command remotely
ssh alice@server.example.org 'uptime && df -h /'

# create a modern key pair; protect the private key with a passphrase
ssh-keygen -t ed25519 -C "alice@laptop"
# install the PUBLIC key on the server
ssh-copy-id alice@server.example.org

# load the key once per session, so you type the passphrase once
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
ssh-add -l

# copy files
scp report.pdf alice@server.example.org:/home/alice/
rsync -avz --progress ./site/ alice@server.example.org:/var/www/site/`,
          },
          {
            t: 'note',
            kind: 'info',
            v: 'You have two files per key: id_ed25519 (private, never share, never upload, permissions 600) and id_ed25519.pub (public, safe to give out). The server keeps public keys in ~/.ssh/authorized_keys and proves you own the matching private key through a cryptographic challenge, so your secret never crosses the network.',
          },
          { t: 'h', v: 'The client config file' },
          {
            t: 'code',
            lang: 'ini',
            v: `# ~/.ssh/config   (chmod 600)
Host web
    HostName server.example.org
    User alice
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes

Host *
    ServerAliveInterval 60
    AddKeysToAgent yes

# now just: ssh web   /   scp file web:/tmp/   /   rsync -av dir/ web:dir/`,
          },
          {
            t: 'term',
            title: 'First key-based login',
            lines: [
              { k: 'cmd', v: 'ssh-keygen -t ed25519 -C "alice@laptop"' },
              { k: 'out', v: 'Enter passphrase (empty for no passphrase): ********' },
              { k: 'ok', v: 'Your public key has been saved in /home/alice/.ssh/id_ed25519.pub' },
              { k: 'cmd', v: 'ssh-copy-id web' },
              { k: 'ok', v: 'Number of key(s) added: 1' },
              { k: 'cmd', v: 'ssh web' },
              { k: 'ok', v: 'Welcome to Debian GNU/Linux 12 (bookworm)' },
              { k: 'err', v: '@ WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED! @' },
              { k: 'warn', v: 'verify with the admin before running ssh-keygen -R host' },
            ],
          },
          { t: 'h', v: 'Safe sshd settings' },
          {
            t: 'table',
            head: ['Setting in /etc/ssh/sshd_config', 'Recommended', 'Why'],
            rows: [
              ['PasswordAuthentication', 'no', 'Stops password guessing entirely'],
              ['PermitRootLogin', 'no', 'Log in as a user, then sudo'],
              ['PubkeyAuthentication', 'yes', 'Use keys'],
              ['AllowUsers', 'alice bob', 'Whitelist who may log in'],
              ['MaxAuthTries', '3', 'Fewer guesses per connection'],
              ['X11Forwarding', 'no', 'Less attack surface'],
            ],
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# ALWAYS test the syntax before reloading
sudo sshd -t
# keep your current session open; reload, then test from a NEW terminal
sudo systemctl reload ssh
# permissions sshd insists on
chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys ~/.ssh/id_ed25519`,
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'Editing sshd_config on a remote server is how people lock themselves out. Confirm key login works in a second terminal BEFORE setting PasswordAuthentication no, run sshd -t first, and never close the original session until the new one works. Also never paste a private key into chats, tickets or git repos.',
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Make a key', v: 'ssh-keygen -t ed25519 and set a passphrase. Look at both files with ls -l ~/.ssh.' },
              { title: 'Write a config entry', v: 'Add a Host block for a throwaway VM you own and connect with its short name.' },
              { title: 'Practice transfers', v: 'Copy a file with scp, then sync a folder twice with rsync -avn (dry run) and notice the second run transfers nothing.' },
              { title: 'Review the server', v: 'On your VM only, run sudo sshd -T | grep -Ei "passwordauth|permitroot" to see the effective settings.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Which file must NEVER leave your machine?',
            options: ['~/.ssh/id_ed25519.pub', '~/.ssh/known_hosts', '~/.ssh/id_ed25519', '~/.ssh/config'],
            answer: 2,
            why: 'The private key (no .pub) is your identity. Anyone holding it can log in as you. The .pub file is meant to be shared.',
          },
          {
            t: 'sources',
            v: [
              { label: 'OpenSSH manual pages', url: 'https://www.openssh.com/manual.html', note: 'ssh, ssh_config, sshd_config, ssh-keygen.' },
            ],
          },
        ],
      },
      {
        id: 'lx-17-storage',
        title: 'L17. Disks, filesystems and LVM',
        mins: 17,
        icon: 'database',
        blocks: [
          {
            t: 'p',
            v: 'Linux has no drive letters. Every disk partition holds a filesystem, and that filesystem is attached ("mounted") at a directory somewhere in the single tree that starts at /. Knowing how to see your disks, check free space and attach storage is essential, and it is also where the most irreversible mistakes happen, so we go carefully.',
          },
          {
            t: 'badges',
            v: [
              { icon: 'database', label: 'lsblk / df / du' },
              { icon: 'layers', label: 'partitions' },
              { icon: 'file', label: 'fstab' },
              { icon: 'layout', label: 'LVM' },
            ],
          },
          {
            t: 'p',
            v: 'Whole disks appear as device files in /dev: sda, sdb for SATA/SCSI/USB, nvme0n1 for NVMe, vda for virtual machines. Partitions add a number: sda1, or nvme0n1p1. The layering goes: disk, partition table (GPT is modern, MBR is legacy), partition, filesystem (ext4, xfs, btrfs, vfat), mount point.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# block device tree with types, sizes, mountpoints
lsblk -f
# free / used space per mounted filesystem, human readable
df -hT
# which directories eat the space (depth 1, sorted)
du -h --max-depth=1 /var 2>/dev/null | sort -h | tail
# inodes can run out even when space remains
df -i

# identify filesystems by UUID (stable, unlike /dev/sdX names)
sudo blkid

# mount / unmount (example device: your own throwaway USB or VM disk)
sudo mkdir -p /mnt/data
sudo mount /dev/sdb1 /mnt/data
mount | grep /mnt/data
sudo umount /mnt/data        # fails with "target is busy" if you cd-ed in
findmnt                      # mount tree
lsof +f -- /mnt/data         # who is holding it`,
          },
          {
            t: 'term',
            title: 'Looking at storage',
            lines: [
              { k: 'cmd', v: 'lsblk -f' },
              { k: 'out', v: 'NAME   FSTYPE  LABEL UUID                 MOUNTPOINTS' },
              { k: 'out', v: 'sda' },
              { k: 'out', v: '├─sda1 vfat          1A2B-3C4D            /boot/efi' },
              { k: 'out', v: '└─sda2 ext4          9f1c...e7a2          /' },
              { k: 'cmd', v: 'df -h /' },
              { k: 'out', v: '/dev/sda2  40G  37G  1.2G  97% /' },
              { k: 'warn', v: 'root filesystem 97% full, find the culprit with du' },
              { k: 'cmd', v: 'sudo umount /mnt/data' },
              { k: 'err', v: 'umount: /mnt/data: target is busy.' },
            ],
          },
          { t: 'h', v: 'Making storage permanent: fstab' },
          {
            t: 'p',
            v: 'A mount made with the mount command vanishes at reboot. /etc/fstab lists what to mount at boot. Each line has six fields: device (prefer UUID=...), mount point, filesystem type, options, dump (legacy, use 0) and fsck pass order (1 for root, 2 for others, 0 to skip).',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# /etc/fstab example line: data disk, ext4, safe options
UUID=3e6be9de-8139-4a5e-9f27-0c1d5d6a1111  /mnt/data  ext4  defaults,noexec,nosuid,nodev,nofail  0  2

# test fstab WITHOUT rebooting
sudo findmnt --verify
sudo mount -a`,
          },
          {
            t: 'table',
            head: ['Step', 'Command (on an EMPTY test disk only)', 'Notes'],
            rows: [
              ['1. Identify disk', 'lsblk', 'Triple-check the device name'],
              ['2. Partition', 'sudo fdisk /dev/sdb  (or parted)', 'Creates GPT + partition; writes on w'],
              ['3. Make filesystem', 'sudo mkfs.ext4 /dev/sdb1', 'Destroys any data on it'],
              ['4. Mount', 'sudo mount /dev/sdb1 /mnt/data', 'Temporary until fstab'],
              ['5. Persist', 'Add UUID line to /etc/fstab', 'Then mount -a to test'],
            ],
          },
          {
            t: 'note',
            kind: 'warn',
            v: 'mkfs, fdisk (after w), dd and wipefs are destructive and have no undo. Writing to the wrong device, for example /dev/sda instead of /dev/sdb, erases your system. Run lsblk right before, compare sizes, and practice only in a disposable VM. A bad fstab line can also drop the machine into emergency mode at boot: the nofail option and a mount -a test protect you.',
          },
          { t: 'h', v: 'LVM in one minute' },
          {
            t: 'p',
            v: 'The Logical Volume Manager adds a flexible layer between disks and filesystems. Physical volumes (PV, disks or partitions) are pooled into a volume group (VG), and from that pool you carve logical volumes (LV) that hold filesystems. The payoff is that an LV can be grown online, spanned across several disks, or snapshotted, without repartitioning.',
          },
          {
            t: 'code',
            lang: 'bash',
            v: `# inspect an existing LVM setup (read-only, safe)
sudo pvs ; sudo vgs ; sudo lvs
# typical grow: add 5G to an LV and resize its ext4 filesystem in one go
sudo lvextend -r -L +5G /dev/vg0/data`,
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Survey', v: 'Run lsblk -f and df -hT. Identify which device holds / and what filesystem it uses.' },
              { title: 'Hunt big files', v: 'du -h --max-depth=1 ~ | sort -h | tail, then dive into the largest directory.' },
              { title: 'Practice with a loop file', v: 'Safe sandbox: truncate -s 100M ~/disk.img && mkfs.ext4 -F ~/disk.img, then sudo mount -o loop ~/disk.img /mnt and df -h /mnt.' },
              { title: 'Clean up', v: 'sudo umount /mnt && rm ~/disk.img.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Why should /etc/fstab use UUID= instead of /dev/sdb1?',
            options: [
              'UUIDs mount faster',
              'Device names like sdb can change between boots; UUIDs stay stable',
              'UUIDs encrypt the disk',
              'fstab only accepts UUIDs',
            ],
            answer: 1,
            why: 'Kernel device names depend on detection order and can swap when disks are added. The filesystem UUID is stored in the filesystem itself and does not change.',
          },
          {
            t: 'sources',
            v: [
              { label: 'man7.org Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'fstab(5), mount(8), lsblk(8), lvm(8).' },
              { label: 'Debian Wiki', url: 'https://wiki.debian.org/', note: 'See fstab and LVM pages.' },
            ],
          },
        ],
      },
    ],
  },
]

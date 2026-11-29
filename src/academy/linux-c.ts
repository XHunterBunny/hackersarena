import type { Chapter } from './types'

export const linuxC: Chapter[] = [
  {
    title: '05 · Automation & scripting',
    lessons: [
      {
        id: 'lx-18-logs',
        title: 'L18. Logs and monitoring',
        mins: 16,
        icon: 'eye',
        blocks: [
          { t: 'p', v: 'Every serious system keeps a diary. Services, the kernel, and the login system all write down what they did and when. When something breaks, or someone tries to break in, the answer is almost always sitting in a log. Learning to read logs fast is one of the most valuable habits in both administration and security.' },
          { t: 'badges', v: [{ icon: 'file', label: '/var/log' }, { icon: 'search', label: 'journalctl' }, { icon: 'repeat', label: 'logrotate' }, { icon: 'eye', label: 'auth.log' }] },
          { t: 'h', v: 'Where logs live' },
          { t: 'p', v: 'Traditional Unix logging writes plain text files under /var/log. Modern systemd distributions also run journald, which stores structured, indexed logs in a binary journal that you query with journalctl. On Debian and Ubuntu you usually get both: rsyslog copies messages into text files while journald keeps its own copy.' },
          {
            t: 'table',
            head: ['Path', 'What it holds'],
            rows: [
              ['/var/log/syslog', 'General system messages (Debian/Ubuntu)'],
              ['/var/log/auth.log', 'Logins, sudo, ssh, PAM events'],
              ['/var/log/kern.log', 'Kernel messages'],
              ['/var/log/dpkg.log', 'Package installs and removals'],
              ['/var/log/apt/history.log', 'What apt changed, and who asked'],
              ['/var/log/wtmp, btmp', 'Binary login history (last) and failed logins (lastb)'],
              ['/var/log/nginx/, /var/log/apache2/', 'Web server access and error logs'],
            ],
          },
          { t: 'h', v: 'Reading text logs' },
          { t: 'p', v: 'Text logs are read with the tools you already know: tail -f follows a file live, grep filters, and less lets you scroll and search with a slash. Pipe them together, as the pipes diagram shows: each tool does one job, and the pipe joins them.' },
          { t: 'visual', id: 'pipes', caption: 'Logs become answers when you chain small tools together.' },
          {
            t: 'code',
            lang: 'bash',
            v: `# follow the auth log live (Ctrl+C to stop)
sudo tail -f /var/log/auth.log

# count failed ssh password attempts per source IP
sudo grep "Failed password" /var/log/auth.log \\
  | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn | head

# who logged in recently, and which logins failed?
last -n 10
sudo lastb -n 10

# show only the last hour of sudo activity
sudo grep "sudo:" /var/log/auth.log | tail -n 20`,
          },
          { t: 'h', v: 'journalctl: the journal query tool' },
          {
            t: 'code',
            lang: 'bash',
            v: `# everything since this boot, newest at the bottom
journalctl -b

# only errors and worse (priority 0-3)
journalctl -p err -b

# one service, follow live
journalctl -u ssh -f

# time window (quote the dates)
journalctl --since "2 hours ago" --until "30 min ago"

# kernel messages only (like dmesg)
journalctl -k

# previous boot - great after a crash
journalctl -b -1

# machine-readable output for scripts
journalctl -u ssh -o json-pretty -n 1

# how much disk is the journal using?
journalctl --disk-usage`,
          },
          {
            t: 'term',
            title: 'hunting failed logins',
            lines: [
              { k: 'cmd', v: 'sudo journalctl -u ssh --since today | grep -c "Failed password"' },
              { k: 'out', v: '47' },
              { k: 'cmd', v: 'sudo journalctl -u ssh --since today | grep "Failed password" | tail -n 3' },
              { k: 'warn', v: 'Sep 30 09:12:01 lab sshd[2211]: Failed password for root from 203.0.113.50 port 51122 ssh2' },
              { k: 'warn', v: 'Sep 30 09:12:04 lab sshd[2213]: Failed password for invalid user admin from 203.0.113.50 port 51140 ssh2' },
              { k: 'warn', v: 'Sep 30 09:12:07 lab sshd[2215]: Failed password for invalid user test from 203.0.113.50 port 51152 ssh2' },
              { k: 'cmd', v: 'sudo journalctl -u ssh --since today | grep "Accepted"' },
              { k: 'ok', v: 'Sep 30 08:01:44 lab sshd[1902]: Accepted publickey for student from 192.168.1.20 port 40022 ssh2' },
              { k: 'err', v: 'Same IP hammering root/admin/test = automated guessing. Block it and disable passwords.' },
            ],
          },
          { t: 'h', v: 'Reading auth.log like a defender' },
          {
            t: 'cards',
            v: [
              { icon: 'bell', title: 'Failed password', v: 'Many in a row from one IP is brute forcing. Note whether the user is valid or "invalid user".' },
              { icon: 'check', title: 'Accepted publickey/password', v: 'A success right after many failures is the line that matters most. Check the source IP.' },
              { icon: 'key', title: 'sudo: COMMAND=', v: 'Shows which user ran which privileged command, from which directory.' },
              { icon: 'target', title: 'New user / group', v: 'useradd or usermod lines you did not make are a classic persistence sign.' },
            ],
          },
          { t: 'h', v: 'logrotate: keeping logs from eating the disk' },
          { t: 'p', v: 'Logs grow forever unless something trims them. logrotate runs daily (via a systemd timer or cron), renames the active file, compresses old ones, and deletes the oldest. Each application drops a small config in /etc/logrotate.d/.' },
          {
            t: 'code',
            lang: 'conf',
            v: `# /etc/logrotate.d/myapp  - rotate our app log weekly
/var/log/myapp/*.log {
    weekly            # rotate once a week
    rotate 8          # keep 8 old copies
    compress          # gzip old logs
    delaycompress     # but leave the newest old one readable
    missingok         # no error if the file is absent
    notifempty        # skip empty logs
    create 0640 root adm
}

# test without changing anything (-d = debug / dry run):
#   sudo logrotate -d /etc/logrotate.d/myapp
# cap the systemd journal size in /etc/systemd/journald.conf:
#   SystemMaxUse=500M`,
          },
          { t: 'note', kind: 'warn', v: 'Never just delete or truncate logs to "save space" on a box you are investigating. Logs are evidence. Attackers clear logs to hide; you should copy them off-host (remote syslog) so they cannot.' },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Follow a log', v: 'In one terminal run sudo tail -f /var/log/auth.log. In another run sudo ls /root and watch the sudo entry appear.' },
              { title: 'Cause a failure', v: 'Run su - nobody-such-user and type a wrong password; find the failure line in auth.log.' },
              { title: 'Query the journal', v: 'Run journalctl -p warning -b and read the most recent five entries. What service produced each?' },
              { title: 'Dry-run logrotate', v: 'Run sudo logrotate -d /etc/logrotate.conf and read what it would do, without changing anything.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Which command shows only error-level (and worse) messages from the current boot?',
            options: ['journalctl -b -p err', 'tail /var/log/errors', 'logrotate -p err', 'last -b err'],
            answer: 0,
            why: 'journalctl -b limits to this boot and -p err filters by priority. The other commands do not exist in that form.',
          },
          {
            t: 'sources',
            v: [
              { label: 'systemd documentation (journalctl)', url: 'https://www.freedesktop.org/software/systemd/man/latest/', note: 'Official manual pages for journalctl and journald.conf.' },
              { label: 'Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'logrotate, last, lastb, grep.' },
            ],
          },
        ],
      },
      {
        id: 'lx-19-bash-basics',
        title: 'L19. Bash scripting basics',
        mins: 18,
        icon: 'code',
        blocks: [
          { t: 'p', v: 'A shell script is just commands saved in a file so you can run them again without retyping. Once you can script, boring repeated work becomes one command, and your security checks become repeatable instead of something you half-remember. This lesson covers the core building blocks.' },
          { t: 'badges', v: [{ icon: 'terminal', label: 'shebang' }, { icon: 'code', label: 'variables' }, { icon: 'puzzle', label: 'conditionals' }, { icon: 'check', label: 'exit codes' }] },
          { t: 'h', v: 'Your first script' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
# hello.sh - the smallest useful script

name="student"            # no spaces around = when assigning
echo "Hello, $name"
echo "Today is $(date +%F)"   # $( ) runs a command, inserts its output
echo "You are in: $PWD"`,
          },
          { t: 'p', v: 'The first line, the shebang, tells the kernel which interpreter runs the file. Using /usr/bin/env bash finds bash wherever it is installed. To run it, make it executable (chmod +x hello.sh) and call it with ./hello.sh, or run bash hello.sh directly.' },
          { t: 'h', v: 'Variables and quoting' },
          { t: 'p', v: 'Quoting is the number one source of shell bugs. Double quotes allow variable expansion. Single quotes are literal. An unquoted variable is split on whitespace and expanded for wildcards, which is how scripts delete the wrong files. The rule: always quote your variables.' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
file="my report.txt"

echo "$file"        # my report.txt   (double quotes: expanded)
echo '$file'        # $file           (single quotes: literal)

touch "$file"       # correct: one file named "my report.txt"
# touch $file       # WRONG: makes two files, "my" and "report.txt"

echo "\${file%.txt}" # my report       (strip a suffix)
echo "\${USER:-nobody}"  # default value if USER is unset`,
          },
          { t: 'h', v: 'Arguments' },
          {
            t: 'table',
            head: ['Variable', 'Meaning'],
            rows: [
              ['$0', 'Name of the script'],
              ['$1, $2 ...', 'First, second argument'],
              ['$#', 'Number of arguments'],
              ['"$@"', 'All arguments, each kept separate (use this one)'],
              ['$?', 'Exit code of the last command'],
              ['$$', 'PID of the current shell'],
            ],
          },
          { t: 'h', v: 'Conditionals and exit codes' },
          { t: 'p', v: 'Every command finishes with an exit code: 0 means success, anything else means failure. The if statement runs a command and looks at that code. [[ ]] is bash test syntax for comparing strings, numbers, and checking files.' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
# checkfile.sh - report on a path given as the first argument

if [[ $# -lt 1 ]]; then
    echo "usage: $0 <path>" >&2     # >&2 sends the message to stderr
    exit 2                          # 2 = bad usage
fi

path="$1"

if [[ -d "$path" ]]; then
    echo "$path is a directory"
elif [[ -f "$path" ]]; then
    size=$(stat -c %s "$path")
    echo "$path is a file of $size bytes"
    [[ -w "$path" ]] && echo "  it is writable by you"
else
    echo "$path does not exist" >&2
    exit 1
fi

if grep -q "root" /etc/passwd; then   # grep -q: silent, just sets exit code
    echo "root user present"
fi
exit 0`,
          },
          {
            t: 'term',
            title: 'running checkfile.sh',
            lines: [
              { k: 'cmd', v: 'chmod +x checkfile.sh' },
              { k: 'cmd', v: './checkfile.sh /etc' },
              { k: 'ok', v: '/etc is a directory' },
              { k: 'ok', v: 'root user present' },
              { k: 'cmd', v: './checkfile.sh /nope; echo "exit=$?"' },
              { k: 'err', v: '/nope does not exist' },
              { k: 'out', v: 'exit=1' },
              { k: 'cmd', v: './checkfile.sh' },
              { k: 'warn', v: 'usage: ./checkfile.sh <path>' },
            ],
          },
          {
            t: 'cards',
            v: [
              { icon: 'check', title: 'Test operators', v: '-f file, -d dir, -e exists, -r/-w/-x permissions, -z empty string, -n non-empty.' },
              { icon: 'puzzle', title: 'Numbers vs strings', v: 'Use -eq -lt -gt for integers; == and != for strings inside [[ ]].' },
              { icon: 'link', title: '&& and ||', v: 'cmd1 && cmd2 runs cmd2 only on success; cmd1 || cmd2 only on failure.' },
            ],
          },
          { t: 'note', kind: 'tip', v: 'Run shellcheck yourself on every script (sudo apt install shellcheck). It catches unquoted variables and dozens of other traps before they bite.' },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Create the script', v: 'Save checkfile.sh in your home directory with nano, then chmod +x it.' },
              { title: 'Test every branch', v: 'Run it on a directory, a file, a missing path, and with no arguments. Check echo $? each time.' },
              { title: 'Break it on purpose', v: 'Create a file named "a b" and remove the quotes around $path. Watch how the behavior changes.' },
              { title: 'Lint it', v: 'Run shellcheck checkfile.sh and fix anything it reports.' },
            ],
          },
          {
            t: 'quiz',
            q: 'What does "touch $file" do when file="my report.txt" and $file is unquoted?',
            options: ['Creates one file called my report.txt', 'Fails with a syntax error', 'Word-splits and creates two files: my and report.txt', 'Deletes the file'],
            answer: 2,
            why: 'Unquoted expansions are split on whitespace, so touch receives two arguments. Always write "$file".',
          },
          {
            t: 'sources',
            v: [
              { label: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/', note: 'The authoritative reference for quoting, expansion, and conditionals.' },
              { label: 'ShellCheck', url: 'https://www.shellcheck.net/', note: 'Paste a script and get bug explanations.' },
            ],
          },
        ],
      },
      {
        id: 'lx-20-bash-advanced',
        title: 'L20. Bash scripting advanced',
        mins: 22,
        icon: 'repeat',
        blocks: [
          { t: 'p', v: 'Basic scripts run top to bottom. Real scripts loop over data, reuse code in functions, clean up after themselves, and stop safely when something goes wrong. This lesson adds those tools and ends with a complete, safe backup script you can actually use.' },
          { t: 'badges', v: [{ icon: 'repeat', label: 'loops' }, { icon: 'layers', label: 'functions' }, { icon: 'shield', label: 'strict mode' }, { icon: 'bug', label: 'shellcheck' }, { icon: 'database', label: 'backups' }] },
          { t: 'h', v: 'Loops' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
# for over a list
for host in web1 web2 db1; do
    echo "checking $host"
done

# for over files (glob, never parse ls output)
for f in /etc/*.conf; do
    [[ -e "$f" ]] || continue       # glob matched nothing
    echo "$f: $(wc -l < "$f") lines"
done

# C-style counter
for ((i = 1; i <= 3; i++)); do echo "try $i"; done

# while read: process a file line by line, safely
while IFS= read -r line; do
    echo "user entry: $line"
done < <(cut -d: -f1 /etc/passwd | head -n 3)

# until / while with a condition
n=0
while [[ $n -lt 3 ]]; do
    n=$((n + 1))          # arithmetic with $(( ))
done`,
          },
          { t: 'h', v: 'Functions and arrays' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
log() {                       # functions take $1, $2 like scripts
    local level="$1"; shift   # local keeps variables inside the function
    printf '%s [%s] %s\\n' "$(date +%T)" "$level" "$*"
}

dirs=("/etc" "/var/log" "$HOME")      # indexed array
dirs+=("/tmp")                        # append
echo "count: \${#dirs[@]}"             # length
for d in "\${dirs[@]}"; do              # quote to keep elements whole
    log INFO "scanning $d"
done

declare -A ports=([ssh]=22 [http]=80)  # associative array (bash 4+)
echo "ssh is port \${ports[ssh]}"

is_root() { [[ $EUID -eq 0 ]]; }       # return value is the exit code
is_root || log WARN "not running as root"`,
          },
          { t: 'h', v: 'Strict mode: fail loudly, not silently' },
          { t: 'p', v: 'By default bash keeps going after errors, which turns a failed cd into "delete everything in the wrong directory". Put the following near the top of every serious script.' },
          {
            t: 'table',
            head: ['Setting', 'Effect'],
            rows: [
              ['set -e', 'Exit immediately when a command fails'],
              ['set -u', 'Treat use of an unset variable as an error (catches typos)'],
              ['set -o pipefail', 'A pipeline fails if ANY stage fails, not just the last'],
              ['IFS=$\'\\n\\t\'', 'Optional: safer word splitting'],
              ['trap ... EXIT', 'Run cleanup code however the script ends'],
            ],
          },
          { t: 'h', v: 'A real backup script' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
# backup.sh - make a timestamped tar.gz of a directory, keep the newest N
# usage: backup.sh <source_dir> <dest_dir> [keep_count]
set -euo pipefail

log() { printf '%s %s\\n' "$(date '+%F %T')" "$*"; }
die() { log "ERROR: $*" >&2; exit 1; }

[[ $# -ge 2 ]] || die "usage: $0 <source_dir> <dest_dir> [keep_count]"
src="$1"
dest="$2"
keep="\${3:-7}"

[[ -d "$src" ]]  || die "source not a directory: $src"
mkdir -p "$dest"
[[ "$keep" =~ ^[0-9]+$ ]] || die "keep_count must be a number"

# work in a temp file so a half-written archive never looks finished
tmp="$(mktemp "$dest/.backup.XXXXXX")"
cleanup() { rm -f "$tmp"; }
trap cleanup EXIT                      # runs on success, error, or Ctrl+C

name="$(basename "$src")-$(date +%Y%m%d-%H%M%S).tar.gz"
log "archiving $src -> $dest/$name"
tar -czf "$tmp" -C "$(dirname "$src")" "$(basename "$src")"
chmod 600 "$tmp"                       # backups often contain secrets
mv "$tmp" "$dest/$name"                # atomic rename = publish
trap - EXIT                            # tmp is gone, nothing to clean

# verify the archive can be read back
tar -tzf "$dest/$name" > /dev/null || die "archive failed verification"
log "verified OK"

# retention: delete everything but the newest $keep archives of this source
prefix="$(basename "$src")-"
mapfile -t old < <(ls -1t "$dest"/"$prefix"*.tar.gz 2>/dev/null | tail -n +"$((keep + 1))")
for f in "\${old[@]}"; do
    log "pruning $f"
    rm -- "$f"
done
log "done"`,
          },
          {
            t: 'term',
            title: 'running the backup',
            lines: [
              { k: 'cmd', v: 'shellcheck backup.sh && echo clean' },
              { k: 'ok', v: 'clean' },
              { k: 'cmd', v: './backup.sh ~/notes ~/backups 3' },
              { k: 'out', v: '2026-09-30 10:02:11 archiving /home/student/notes -> /home/student/backups/notes-20260930-100211.tar.gz' },
              { k: 'ok', v: '2026-09-30 10:02:11 verified OK' },
              { k: 'warn', v: '2026-09-30 10:02:11 pruning /home/student/backups/notes-20260926-091500.tar.gz' },
              { k: 'ok', v: '2026-09-30 10:02:11 done' },
              { k: 'cmd', v: './backup.sh /nope ~/backups' },
              { k: 'err', v: '2026-09-30 10:02:30 ERROR: source not a directory: /nope' },
            ],
          },
          { t: 'note', kind: 'warn', v: 'Scripts with rm and variables are dangerous. Test with echo in front of rm first, keep the set -u line so an empty variable cannot turn into rm -rf "/", and try everything in a throwaway directory or VM before pointing it at real data.' },
          { t: 'note', kind: 'tip', v: 'Debug with bash -x script.sh (prints every command as it runs) and lint with shellcheck. shellcheck explains each warning code, for example SC2086 for a missing quote.' },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Make sample data', v: 'mkdir -p ~/notes && echo hi > ~/notes/a.txt, so you have something safe to archive.' },
              { title: 'Save and lint', v: 'Save backup.sh, chmod +x, run shellcheck backup.sh and fix every warning.' },
              { title: 'Run it five times', v: 'Run it with keep_count 3 (wait a second between runs) and confirm only three archives remain.' },
              { title: 'Test failure', v: 'Press Ctrl+C mid-run on a large directory and confirm no .backup.* temp file is left behind.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Why is "set -o pipefail" useful?',
            options: ['It makes pipes run faster', 'It makes a pipeline fail if any stage fails, not only the last one', 'It lets pipes carry binary data', 'It disables error messages'],
            answer: 1,
            why: 'Without pipefail, "false | cat" succeeds because only the last command counts. With it, the failure is not hidden.',
          },
          {
            t: 'sources',
            v: [
              { label: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/', note: 'See The Set Builtin and Shell Functions.' },
              { label: 'ShellCheck', url: 'https://www.shellcheck.net/', note: 'Wiki pages explain every SC code.' },
            ],
          },
        ],
      },
      {
        id: 'lx-21-cron',
        title: 'L21. Scheduling: cron, systemd timers, at',
        mins: 15,
        icon: 'bell',
        blocks: [
          { t: 'p', v: 'Scripts are most valuable when they run without you. Backups at 2 AM, log checks every hour, certificate renewals every week. Linux gives you three schedulers: cron for repeating jobs, systemd timers for repeating jobs with better logging and dependencies, and at for one-off jobs.' },
          { t: 'badges', v: [{ icon: 'repeat', label: 'cron' }, { icon: 'cpu', label: 'systemd timers' }, { icon: 'bell', label: 'at' }, { icon: 'eye', label: 'audit jobs' }] },
          { t: 'visual', id: 'hunter-loop', caption: 'Automation is a loop: schedule, run, check the output, improve.' },
          { t: 'h', v: 'Crontab syntax' },
          { t: 'p', v: 'Each line in a crontab has five time fields followed by a command. An asterisk means every value, a slash means steps, a comma means a list, and a dash means a range. Edit your personal crontab with crontab -e; list it with crontab -l.' },
          {
            t: 'code',
            lang: 'cron',
            v: `# .---------------- minute (0-59)
# | .-------------- hour (0-23)
# | | .------------ day of month (1-31)
# | | | .---------- month (1-12)
# | | | | .-------- day of week (0-7, Sun = 0 or 7)
# | | | | |
# * * * * *  command

30 2 * * *     /home/student/backup.sh /home/student/notes /home/student/backups 7
*/15 * * * *   /usr/bin/df -h / >> /home/student/disk.log 2>&1
0 9 * * 1-5    /home/student/report.sh          # weekdays at 09:00
@reboot        /home/student/on-boot.sh         # special shortcuts: @daily @weekly ...

# cron has a tiny PATH, so use absolute paths and set variables at the top:
# PATH=/usr/local/bin:/usr/bin:/bin
# MAILTO=""   # silence email of job output`,
          },
          {
            t: 'table',
            head: ['Where', 'Purpose'],
            rows: [
              ['crontab -e', 'Per-user jobs, run as that user'],
              ['/etc/crontab', 'System file with an extra user column'],
              ['/etc/cron.d/', 'Drop-in system job files'],
              ['/etc/cron.daily/ hourly weekly monthly', 'Drop in an executable script, no time fields needed'],
              ['/etc/cron.allow, cron.deny', 'Which users may use cron'],
            ],
          },
          {
            t: 'term',
            title: 'scheduling and checking',
            lines: [
              { k: 'cmd', v: '(crontab -l 2>/dev/null; echo "*/5 * * * * date >> /tmp/cron-test.log") | crontab -' },
              { k: 'cmd', v: 'crontab -l' },
              { k: 'out', v: '*/5 * * * * date >> /tmp/cron-test.log' },
              { k: 'cmd', v: 'sudo journalctl -u cron --since "10 min ago"' },
              { k: 'ok', v: 'CRON[3120]: (student) CMD (date >> /tmp/cron-test.log)' },
              { k: 'cmd', v: 'cat /tmp/cron-test.log' },
              { k: 'ok', v: 'Tue Sep 30 10:05:01 UTC 2026' },
              { k: 'warn', v: 'No output? Check the service: systemctl status cron' },
            ],
          },
          { t: 'h', v: 'systemd timers' },
          { t: 'p', v: 'A timer is a unit that activates a matching service unit on a schedule. Advantages over cron: logs go to the journal, you can see the next run time, missed runs can catch up after downtime (Persistent=true), and you can add resource limits and sandboxing to the service.' },
          {
            t: 'code',
            lang: 'ini',
            v: `# /etc/systemd/system/backup.service
[Unit]
Description=Nightly notes backup

[Service]
Type=oneshot
User=student
ExecStart=/home/student/backup.sh /home/student/notes /home/student/backups 7
ProtectSystem=strict               # sandbox: / is read-only for this job
ReadWritePaths=/home/student/backups

# /etc/systemd/system/backup.timer
[Unit]
Description=Run backup nightly

[Timer]
OnCalendar=*-*-* 02:30:00
Persistent=true                    # run at next boot if the machine was off
RandomizedDelaySec=300

[Install]
WantedBy=timers.target

# enable with:
#   sudo systemctl daemon-reload
#   sudo systemctl enable --now backup.timer
#   systemctl list-timers
#   systemd-analyze calendar "Mon..Fri 09:00"   # validate a schedule`,
          },
          { t: 'h', v: 'at: run something once' },
          {
            t: 'code',
            lang: 'bash',
            v: `sudo apt install at
echo "/home/student/backup.sh /home/student/notes /home/student/backups" | at 23:00
at now + 10 minutes <<< "touch /tmp/at-was-here"
atq            # list pending jobs
atrm 3         # remove job number 3`,
          },
          { t: 'note', kind: 'warn', v: 'Cron and timers are a favorite persistence spot for attackers. Audit them regularly: crontab -l for each user, ls /etc/cron.*, and systemctl list-timers --all. An unknown job that fetches and runs something from the internet is a red flag.' },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Add a cron job', v: 'Use crontab -e to add * * * * * date >> /tmp/tick.log and wait two minutes.' },
              { title: 'Check it ran', v: 'Read /tmp/tick.log and the journal entry from journalctl -u cron.' },
              { title: 'Convert to a timer', v: 'Create tick.service and tick.timer with OnCalendar=minutely, enable the timer, and view it with systemctl list-timers.' },
              { title: 'Clean up', v: 'Remove the cron line with crontab -e, and run systemctl disable --now tick.timer.' },
            ],
          },
          {
            t: 'quiz',
            q: 'What does the cron schedule "*/15 * * * *" mean?',
            options: ['Once at 15:00 every day', 'Every 15 minutes', 'On the 15th of each month', 'Every 15 hours'],
            answer: 1,
            why: 'The first field is minutes; */15 means every 15th minute: 0, 15, 30, 45.',
          },
          {
            t: 'sources',
            v: [
              { label: 'systemd.timer manual', url: 'https://www.freedesktop.org/software/systemd/man/latest/', note: 'See systemd.timer, systemd.time, and systemd.service.' },
              { label: 'Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'crontab(5), crontab(1), at(1).' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: '06 · Secure & ship',
    lessons: [
      {
        id: 'lx-22-hardening',
        title: 'L22. Hardening a server',
        mins: 24,
        icon: 'shield',
        blocks: [
          { t: 'p', v: 'Hardening means shrinking the ways a machine can be attacked: fewer services, fewer open ports, stronger logins, and faster patching. You are not making it unbreakable; you are making the easy attacks fail. Do this on your own VM or a cheap throwaway server, never on someone else\'s.' },
          { t: 'badges', v: [{ icon: 'zap', label: 'updates' }, { icon: 'fire', label: 'ufw firewall' }, { icon: 'key', label: 'ssh keys' }, { icon: 'lock', label: 'fail2ban' }, { icon: 'unlock', label: 'least privilege' }] },
          { t: 'note', kind: 'warn', v: 'Firewall and sshd changes can lock you out. Always keep a second SSH session open while you change them, test in that second session before closing the first, and on a cloud VM know where the web console is.' },
          { t: 'h', v: '1. Patch first' },
          { t: 'p', v: 'Most real-world compromises use known bugs with available fixes. Update now, and automate security updates so you never fall behind.' },
          {
            t: 'code',
            lang: 'bash',
            v: `# update package lists and install all available upgrades
sudo apt update && sudo apt upgrade -y

# automatic security updates
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades

# verify the config and dry-run it
cat /etc/apt/apt.conf.d/20auto-upgrades
sudo unattended-upgrade --dry-run --debug | tail -n 5

# is a reboot needed (kernel update)?
[ -f /var/run/reboot-required ] && echo "reboot required"`,
          },
          { t: 'h', v: '2. Firewall: deny by default' },
          { t: 'p', v: 'ufw ("uncomplicated firewall") is a friendly front end for the kernel packet filter (nftables underneath on modern releases). The policy: block all incoming traffic, allow outgoing, then open only the ports you need.' },
          {
            t: 'code',
            lang: 'bash',
            v: `sudo apt install ufw

# order matters: allow SSH BEFORE enabling, or you lock yourself out
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp comment "ssh"
# sudo ufw limit 22/tcp          # also rate-limits repeated connections
# sudo ufw allow from 192.168.1.0/24 to any port 22   # only from your LAN
# sudo ufw allow 443/tcp         # only if you run a web server

sudo ufw enable
sudo ufw status verbose

# curious what is underneath? (read only)
sudo nft list ruleset | head -n 20`,
          },
          { t: 'h', v: '3. Lock down SSH' },
          {
            t: 'code',
            lang: 'bash',
            v: `# on your CLIENT machine: create a key and copy it to the server first
ssh-keygen -t ed25519 -C "student@lab"
ssh-copy-id student@SERVER_IP
ssh student@SERVER_IP          # confirm key login works BEFORE continuing

# on the SERVER, put overrides in a drop-in file, not the main config
sudo tee /etc/ssh/sshd_config.d/99-hardening.conf >/dev/null <<'EOF'
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
KbdInteractiveAuthentication no
MaxAuthTries 3
LoginGraceTime 30
X11Forwarding no
AllowUsers student
EOF

# validate syntax, THEN reload (keeps existing sessions alive)
sudo sshd -t && sudo systemctl reload ssh`,
          },
          { t: 'h', v: '4. fail2ban: automatic blocking' },
          {
            t: 'code',
            lang: 'ini',
            v: `# sudo apt install fail2ban
# /etc/fail2ban/jail.local   (never edit jail.conf; updates overwrite it)
[DEFAULT]
bantime  = 1h
findtime = 10m
maxretry = 4
ignoreip = 127.0.0.1/8 192.168.1.0/24   # never ban yourself

[sshd]
enabled = true

# sudo systemctl enable --now fail2ban
# sudo fail2ban-client status sshd
# sudo fail2ban-client set sshd unbanip 203.0.113.50`,
          },
          { t: 'visual', id: 'brute-lockout', caption: 'Lockout and banning turn unlimited guessing into a losing game for the attacker.' },
          {
            t: 'term',
            title: 'hardening verification',
            lines: [
              { k: 'cmd', v: 'sudo ufw status | head -n 6' },
              { k: 'ok', v: 'Status: active' },
              { k: 'ok', v: '22/tcp                     ALLOW       Anywhere' },
              { k: 'cmd', v: 'sudo sshd -T | grep -E "permitrootlogin|passwordauthentication"' },
              { k: 'ok', v: 'permitrootlogin no' },
              { k: 'ok', v: 'passwordauthentication no' },
              { k: 'cmd', v: 'sudo fail2ban-client status sshd | grep "Currently banned"' },
              { k: 'warn', v: '   |- Currently banned: 2' },
              { k: 'cmd', v: 'ssh -o PubkeyAuthentication=no student@localhost' },
              { k: 'err', v: 'student@localhost: Permission denied (publickey).' },
            ],
          },
          { t: 'h', v: '5. Least privilege' },
          {
            t: 'cards',
            v: [
              { icon: 'key', title: 'Use sudo, not root', v: 'Do daily work as a normal user. Give sudo only to people who need it, and check with getent group sudo.' },
              { icon: 'layers', title: 'Service accounts', v: 'Run each daemon as its own user with no shell (nologin) and no home directory access it does not need.' },
              { icon: 'file', title: 'Tight permissions', v: 'Private keys 600, .ssh 700, config files with secrets 640 at most. Use umask 027 for server accounts.' },
              { icon: 'server', title: 'Remove what you do not use', v: 'ss -tulpn then stop and disable every service you cannot justify; apt purge what you do not need.' },
            ],
          },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Snapshot the VM', v: 'Take a VM snapshot so you can roll back if you lock yourself out.' },
              { title: 'Open two sessions', v: 'Log in over SSH twice. Do the changes in one; keep the other untouched as a lifeline.' },
              { title: 'Apply and test', v: 'Update, set up ufw with SSH allowed, add your key, write the sshd drop-in, run sshd -t, reload, and test a NEW login from a third terminal.' },
              { title: 'Trigger fail2ban', v: 'From a second machine you own, fail the password login several times and confirm the ban with fail2ban-client status sshd. Then unban yourself.' },
            ],
          },
          {
            t: 'quiz',
            q: 'Why run "sudo sshd -t" before reloading sshd after editing its config?',
            options: ['It restarts the firewall', 'It validates the syntax so a typo cannot break remote access', 'It generates new host keys', 'It increases login speed'],
            answer: 1,
            why: 'A bad config can stop sshd from starting, cutting off remote access. -t checks it without applying it.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Ubuntu UFW guide', url: 'https://help.ubuntu.com/community/UFW', note: 'Rules, profiles, and logging.' },
              { label: 'OpenSSH manual', url: 'https://www.openssh.com/manual.html', note: 'sshd_config options reference.' },
            ],
          },
        ],
      },
      {
        id: 'lx-23-audit',
        title: 'L23. Auditing your own box',
        mins: 22,
        icon: 'search',
        blocks: [
          { t: 'p', v: 'After hardening, you check your work the same way an attacker would look at a freshly reached machine: what can I read, what runs with extra power, what is listening, and what can I change? Seeing your system from that angle shows gaps you would never notice as the owner. Only audit systems you own or are authorized to test.' },
          { t: 'badges', v: [{ icon: 'eye', label: 'SUID hunt' }, { icon: 'network', label: 'listening ports' }, { icon: 'key', label: 'sudoers review' }, { icon: 'shield', label: 'lynis' }] },
          { t: 'visual', id: 'api-layers', caption: 'Audit layer by layer: network exposure, services, accounts, then files.' },
          { t: 'h', v: 'What attackers look for' },
          {
            t: 'table',
            head: ['Attacker looks for', 'Why it helps them', 'How you close it'],
            rows: [
              ['Open ports / old services', 'Remote entry point', 'Firewall, stop unused services, patch'],
              ['SUID/SGID binaries', 'Run as owner (often root) with bugs', 'Remove the bit from what you do not need'],
              ['World-writable files and dirs', 'Replace scripts or plant files', 'chmod o-w, sticky bit on shared dirs'],
              ['Loose sudo rules', 'Easy root via editors or shells', 'Specific commands only, avoid NOPASSWD ALL'],
              ['Secrets in history, env, configs', 'Reuse passwords and tokens', 'Permissions 600, vault, rotate'],
              ['Writable cron/systemd jobs', 'Persistent root execution', 'Root-owned, not group or world writable'],
            ],
          },
          { t: 'h', v: 'Filesystem checks' },
          {
            t: 'code',
            lang: 'bash',
            v: `# SUID (4000) and SGID (2000) files - compare against a known-good list
sudo find / -xdev \\( -perm -4000 -o -perm -2000 \\) -type f -ls 2>/dev/null

# save a baseline now, diff it after updates or suspicion later
sudo find / -xdev -perm -4000 -type f 2>/dev/null | sort > ~/suid.baseline
# ...later:
sudo find / -xdev -perm -4000 -type f 2>/dev/null | sort | diff ~/suid.baseline -

# world-writable files (excluding /proc and /sys), and dirs missing the sticky bit
sudo find / -xdev -type f -perm -0002 -ls 2>/dev/null
sudo find / -xdev -type d -perm -0002 ! -perm -1000 -ls 2>/dev/null

# files nobody owns (leftovers from deleted users)
sudo find / -xdev \\( -nouser -o -nogroup \\) -ls 2>/dev/null

# recently modified files in system areas (last 2 days)
sudo find /etc /usr/local /usr/bin -mtime -2 -type f 2>/dev/null`,
          },
          { t: 'h', v: 'Network and account checks' },
          {
            t: 'code',
            lang: 'bash',
            v: `# what is listening, and which process owns it?
sudo ss -tulpn
#  127.0.0.1:port  = local only (fine)
#  0.0.0.0:port or [::]:port = reachable from the network (justify it)

# accounts: who has a login shell, who has UID 0, who has no password?
grep -v -E "nologin|false" /etc/passwd
awk -F: '$3 == 0 {print $1}' /etc/passwd          # should print only root
sudo awk -F: '$2 == "" {print $1}' /etc/shadow      # empty passwords: should print nothing

# who can sudo, and what exactly?
getent group sudo
sudo -l                                   # your own rights
sudo grep -rn -v -E "^#|^$" /etc/sudoers /etc/sudoers.d/
sudo visudo -c                            # syntax check

# persistence spots
sudo ls -la /etc/cron.* /var/spool/cron/crontabs 2>/dev/null
systemctl list-timers --all
ls -la ~/.ssh/authorized_keys /root/.ssh/authorized_keys 2>/dev/null`,
          },
          {
            t: 'term',
            title: 'audit findings',
            lines: [
              { k: 'cmd', v: 'sudo ss -tulpn | grep LISTEN' },
              { k: 'ok', v: 'tcp LISTEN 0 128 0.0.0.0:22   users:(("sshd",pid=801))' },
              { k: 'warn', v: 'tcp LISTEN 0 80  0.0.0.0:3306 users:(("mysqld",pid=944))' },
              { k: 'cmd', v: 'sudo find /home -type f -perm -0002 -ls' },
              { k: 'err', v: '131072 4 -rw-rw-rw- 1 student student 210 Sep 12 deploy-token.txt' },
              { k: 'cmd', v: 'sudo grep -rn NOPASSWD /etc/sudoers.d/' },
              { k: 'err', v: '/etc/sudoers.d/90-helper:1:helper ALL=(ALL) NOPASSWD: ALL' },
              { k: 'out', v: 'Fixes: bind mysql to 127.0.0.1, chmod 600 the token, scope the sudo rule.' },
            ],
          },
          { t: 'h', v: 'Automated audit with lynis' },
          { t: 'p', v: 'lynis is an open source auditing tool that runs hundreds of checks and produces warnings, suggestions, and a hardening index. It changes nothing; it reports. Work through its suggestions one at a time and re-run.' },
          {
            t: 'code',
            lang: 'bash',
            v: `sudo apt install lynis
sudo lynis audit system                      # full scan (a few minutes)

# results are stored here:
sudo grep -E "^(warning|suggestion)\\[\\]" /var/log/lynis-report.dat | head -n 20
sudo grep hardening_index /var/log/lynis-report.dat`,
          },
          { t: 'note', kind: 'tip', v: 'Do not chase a perfect score. Read each suggestion, decide if it applies to this machine, fix what matters, and note what you accept. A hardening index that rises between runs is the goal.' },
          { t: 'note', kind: 'warn', v: 'Do not blindly chmod or remove SUID bits on system binaries like sudo, passwd, or mount; you can break logins. Research each binary first and change one thing at a time on a snapshot-protected VM.' },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Baseline', v: 'Create the SUID baseline file and count the entries with wc -l.' },
              { title: 'Plant a finding', v: 'Create a test file with chmod 666 ~/oops.txt, then find it with the world-writable command. Fix it with chmod 600.' },
              { title: 'Inspect listeners', v: 'Run ss -tulpn and for every 0.0.0.0 line write down why it exists. Stop anything you cannot explain.' },
              { title: 'Run lynis', v: 'Run it, note the hardening index, fix two suggestions, and run it again.' },
            ],
          },
          {
            t: 'quiz',
            q: 'A service shows as listening on 127.0.0.1:5432. What does that mean?',
            options: ['It is exposed to the whole internet', 'It accepts connections only from the same machine', 'It is blocked by the kernel', 'It is an IPv6-only service'],
            answer: 1,
            why: '127.0.0.1 is the loopback address; only local processes can connect, which is the safe setting for databases.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Lynis', url: 'https://cisofy.com/lynis/', note: 'Project site and documentation for the auditing tool.' },
              { label: 'Linux man pages', url: 'https://man7.org/linux/man-pages/', note: 'find(1), ss(8), sudoers(5).' },
            ],
          },
        ],
      },
      {
        id: 'lx-24-docker',
        title: 'L24. Containers with Docker',
        mins: 20,
        icon: 'layers',
        blocks: [
          { t: 'p', v: 'A container is a normal Linux process wrapped in isolation: its own view of the filesystem, network, and process list. Containers make software easy to package and run the same everywhere. For a security learner they are also the safest way to run deliberately vulnerable practice apps without installing anything messy on your machine.' },
          { t: 'badges', v: [{ icon: 'layers', label: 'images' }, { icon: 'server', label: 'containers' }, { icon: 'database', label: 'volumes' }, { icon: 'network', label: 'ports' }, { icon: 'bug', label: 'Juice Shop' }] },
          { t: 'h', v: 'Images versus containers' },
          {
            t: 'cards',
            v: [
              { icon: 'file', title: 'Image', v: 'A read-only template: filesystem layers plus metadata. Like a class or installer. Built from a Dockerfile or pulled from a registry.' },
              { icon: 'server', title: 'Container', v: 'A running (or stopped) instance of an image with a thin writable layer on top. Delete it and that layer is gone.' },
              { icon: 'database', title: 'Volume', v: 'Storage managed outside the container, so data survives when the container is removed.' },
              { icon: 'network', title: 'Port mapping', v: '-p HOST:CONTAINER publishes a container port on the host. Without it, nothing outside can reach the container.' },
            ],
          },
          { t: 'visual', id: 'web-stack', caption: 'A web app is layers: browser, server, app code, data. A container packs the right-hand layers together.' },
          { t: 'h', v: 'Install and first commands' },
          {
            t: 'code',
            lang: 'bash',
            v: `# Debian/Ubuntu: simplest route from the distro repos
sudo apt install docker.io
sudo systemctl enable --now docker

# running docker needs root. Adding yourself to the docker group is
# convenient but is effectively root access - only do it on a lab VM.
# sudo usermod -aG docker $USER   (log out and in afterwards)

sudo docker run --rm hello-world           # pull + run + clean up
sudo docker images                         # list local images
sudo docker ps                             # running containers
sudo docker ps -a                          # including stopped ones
sudo docker logs -f NAME                   # follow container output
sudo docker exec -it NAME sh               # shell inside a running container
sudo docker stop NAME && sudo docker rm NAME
sudo docker system df                      # disk used by images/volumes`,
          },
          { t: 'h', v: 'Run a vulnerable training app' },
          { t: 'p', v: 'OWASP Juice Shop is an intentionally insecure web shop maintained for security training. It has injection, broken access control, and many other flaws to practice on legally. Bind it to 127.0.0.1 so only your own machine can reach it, never the open network.' },
          {
            t: 'code',
            lang: 'bash',
            v: `# publish ONLY on loopback: 127.0.0.1:3000 on the host -> 3000 in the container
sudo docker run -d --name juice \\
  --restart unless-stopped \\
  -p 127.0.0.1:3000:3000 \\
  bkimminich/juice-shop

# open http://127.0.0.1:3000 in a browser on the same machine
# from another machine use an SSH tunnel instead of exposing the port:
#   ssh -L 3000:127.0.0.1:3000 student@SERVER_IP

# data that should persist: a named volume
sudo docker volume create labdata
sudo docker run --rm -v labdata:/data alpine sh -c "echo saved > /data/note.txt"
sudo docker run --rm -v labdata:/data alpine cat /data/note.txt`,
          },
          {
            t: 'term',
            title: 'starting the lab',
            lines: [
              { k: 'cmd', v: 'sudo docker run -d --name juice -p 127.0.0.1:3000:3000 bkimminich/juice-shop' },
              { k: 'out', v: 'Unable to find image locally... Pulling from bkimminich/juice-shop' },
              { k: 'ok', v: 'Status: Downloaded newer image for bkimminich/juice-shop:latest' },
              { k: 'cmd', v: 'sudo docker ps --format "{{.Names}}  {{.Ports}}"' },
              { k: 'ok', v: 'juice  127.0.0.1:3000->3000/tcp' },
              { k: 'cmd', v: 'curl -sI http://127.0.0.1:3000 | head -n 1' },
              { k: 'ok', v: 'HTTP/1.1 200 OK' },
              { k: 'cmd', v: 'sudo ss -tlnp | grep 3000' },
              { k: 'warn', v: 'If this shows 0.0.0.0:3000 you published it to the network. Recreate with 127.0.0.1.' },
            ],
          },
          { t: 'h', v: 'Container security habits' },
          {
            t: 'table',
            head: ['Habit', 'Why'],
            rows: [
              ['Publish ports on 127.0.0.1 unless needed', 'Docker adds its own firewall rules that can bypass ufw'],
              ['Never run vulnerable apps on a public IP', 'Scanners find them within hours'],
              ['Do not add untrusted users to the docker group', 'Group members can get root on the host'],
              ['Avoid --privileged and mounting /var/run/docker.sock', 'Breaks the isolation that protects the host'],
              ['Use --read-only, --cap-drop ALL, and a non-root USER for your own images', 'Smaller blast radius if the app is compromised'],
              ['Pin image versions and pull from trusted publishers', "Avoids surprise changes and malicious images"],
            ],
          },
          { t: 'note', kind: 'warn', v: 'Docker publishes ports by editing iptables/nftables directly, so a rule like -p 3000:3000 can be reachable even when ufw says it is blocked. Bind to 127.0.0.1 and tunnel with SSH. Run training apps only in a VM or on a machine with no sensitive data.' },
          { t: 'h', v: 'Try it' },
          {
            t: 'steps',
            v: [
              { title: 'Install and test', v: 'Install docker.io and run hello-world. Read each line of its explanation.' },
              { title: 'Start Juice Shop', v: 'Run the loopback-only command above, open it in a browser, and create a test account.' },
              { title: 'Prove isolation', v: 'Run docker exec -it juice sh, list files, then exit. Note that the container has its own filesystem.' },
              { title: 'Reset the lab', v: 'Run docker rm -f juice then start it again and see that your account is gone: the writable layer was discarded.' },
            ],
          },
          {
            t: 'quiz',
            q: 'You remove a container that had no volume. What happens to files it wrote inside itself?',
            options: ['They move to the image', 'They are kept in /var/lib forever', 'They are lost with the container', 'They sync to the registry'],
            answer: 2,
            why: 'The writable layer belongs to the container. Persistent data needs a volume or bind mount.',
          },
          {
            t: 'sources',
            v: [
              { label: 'Docker documentation', url: 'https://docs.docker.com/', note: 'Install, CLI reference, networking, and volumes.' },
              { label: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', note: 'Project page with run instructions and companion guide.' },
            ],
          },
        ],
      },
      {
        id: 'lx-25-capstone',
        title: 'L25. Capstone: build and harden a lab server',
        mins: 30,
        icon: 'award',
        blocks: [
          { t: 'p', v: 'Time to combine everything. You will build a small lab server from scratch, secure it, automate its upkeep, verify it with an audit, and run a practice target safely. Work in a fresh VM (Ubuntu Server or Debian) that you can snapshot and destroy. Treat it as a checklist: do a step, run its check, tick it off.' },
          { t: 'badges', v: [{ icon: 'flag', label: 'end to end' }, { icon: 'shield', label: 'hardened' }, { icon: 'repeat', label: 'automated' }, { icon: 'search', label: 'audited' }, { icon: 'award', label: 'portfolio-ready' }] },
          { t: 'img', id: 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?w=1200&h=500&fit=crop&auto=format', caption: 'Your lab server: small, patched, and boring on purpose.' },
          { t: 'note', kind: 'warn', v: 'Take a VM snapshot before step 4. Keep a second SSH session open whenever you touch ufw or sshd. If you lock yourself out, revert the snapshot rather than panicking.' },
          { t: 'h', v: 'The build' },
          {
            t: 'steps',
            v: [
              { title: '1. Fresh install and update', v: 'Install the OS, create a normal user with sudo, then run apt update && apt upgrade -y and reboot if /var/run/reboot-required exists. Set a hostname with hostnamectl set-hostname lab.' },
              { title: '2. Users and permissions', v: 'Confirm only root has UID 0, lock unneeded accounts, set umask 027 for your user, and make sure ~/.ssh is 700 and authorized_keys is 600.' },
              { title: '3. SSH keys', v: 'Generate an ed25519 key on your client, ssh-copy-id it, and confirm key login from a new terminal.' },
              { title: '4. Harden sshd', v: 'Snapshot the VM. Add the drop-in (no root login, no passwords, AllowUsers, MaxAuthTries 3), run sshd -t, reload, and test a new login while the old one stays open.' },
              { title: '5. Firewall', v: 'ufw default deny incoming, allow 22/tcp (use limit), enable, verify with ufw status verbose.' },
              { title: '6. fail2ban and auto-updates', v: 'Install fail2ban with an sshd jail, install unattended-upgrades, and dry-run it.' },
              { title: '7. Backups and scheduling', v: 'Install the L20 backup script, test it by hand, then schedule it with a systemd timer or cron. Confirm it ran from the journal.' },
              { title: '8. Monitoring', v: 'Write a small daily report script (below), schedule it, and confirm logrotate and journal size limits are sane.' },
              { title: '9. Audit', v: 'Run the SUID/world-writable/ss checks and lynis. Record the hardening index, fix at least three findings, re-run.' },
              { title: '10. Practice target', v: 'Run Juice Shop in Docker bound to 127.0.0.1 and reach it only through an SSH tunnel from your client.' },
            ],
          },
          { t: 'h', v: 'A daily security report script' },
          {
            t: 'code',
            lang: 'bash',
            v: `#!/usr/bin/env bash
# daily-report.sh - summarize the last 24h of security-relevant events
set -euo pipefail

since="24 hours ago"
echo "=== Security report for $(hostname) - $(date '+%F %T') ==="

echo
echo "-- Failed ssh logins (top sources) --"
journalctl -u ssh --since "$since" --no-pager 2>/dev/null \\
  | grep "Failed password" | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn | head -n 5 || true

echo
echo "-- Successful logins --"
journalctl -u ssh --since "$since" --no-pager 2>/dev/null | grep "Accepted" | tail -n 5 || true

echo
echo "-- sudo commands --"
journalctl _COMM=sudo --since "$since" --no-pager 2>/dev/null | grep "COMMAND" | tail -n 10 || true

echo
echo "-- Listening on all interfaces --"
ss -tuln | awk 'NR>1 && $5 ~ /^(0\\.0\\.0\\.0|\\[::\\]|\\*):/ {print $1, $5}'

echo
echo "-- Firewall --"
ufw status | head -n 1 || echo "ufw: need root to read status"

echo
echo "-- Pending reboot / updates --"
[[ -f /var/run/reboot-required ]] && echo "REBOOT REQUIRED" || echo "no reboot needed"
apt list --upgradable 2>/dev/null | tail -n +2 | wc -l | xargs echo "upgradable packages:"

echo
echo "-- Disk --"
df -h / | tail -n 1`,
          },
          {
            t: 'term',
            title: 'final verification run',
            lines: [
              { k: 'cmd', v: 'sudo ./daily-report.sh | head -n 12' },
              { k: 'out', v: '=== Security report for lab - 2026-09-30 18:00:02 ===' },
              { k: 'warn', v: '     31 203.0.113.50' },
              { k: 'ok', v: 'Sep 30 17:41:10 lab sshd[4410]: Accepted publickey for student from 192.168.1.20' },
              { k: 'ok', v: 'tcp 0.0.0.0:22' },
              { k: 'ok', v: 'Status: active' },
              { k: 'ok', v: 'no reboot needed' },
              { k: 'ok', v: 'upgradable packages: 0' },
              { k: 'cmd', v: 'sudo lynis audit system --quick | grep "Hardening index"' },
              { k: 'ok', v: 'Hardening index : 78 [###############     ]' },
              { k: 'err', v: 'Anything unexpected above (new listener, unknown sudo command)? Investigate it now.' },
            ],
          },
          { t: 'visual', id: 'bounty-lifecycle', caption: 'Security work is a cycle: find, report or fix, verify, repeat. Your audit loop is the defender side of it.' },
          { t: 'h', v: 'Final checklist' },
          {
            t: 'table',
            head: ['Area', 'Pass condition', 'How to verify'],
            rows: [
              ['Patching', '0 upgradable packages, auto updates on', 'apt list --upgradable; unattended-upgrade --dry-run'],
              ['SSH', 'Keys only, no root, AllowUsers set', 'sshd -T | grep -Ei "permitroot|passwordauth|allowusers"'],
              ['Firewall', 'Default deny, only needed ports', 'ufw status verbose'],
              ['Brute force', 'fail2ban sshd jail active', 'fail2ban-client status sshd'],
              ['Exposure', 'No unexplained 0.0.0.0 listeners', 'ss -tulpn'],
              ['Files', 'No stray world-writable files, SUID matches baseline', 'find commands from L23'],
              ['Backups', 'Timer runs, archive verifies', 'systemctl list-timers; tar -tzf'],
              ['Audit', 'lynis index recorded and improving', 'lynis audit system'],
            ],
          },
          { t: 'h', v: 'Self-test quiz' },
          {
            t: 'quiz',
            q: 'You are about to disable password logins over SSH. What must you confirm first?',
            options: ['That ufw is disabled', 'That key-based login works from a separate new session', 'That fail2ban is stopped', 'That the server has been rebooted'],
            answer: 1,
            why: 'If keys are not working and you disable passwords, you cannot get back in. Test a new login while an existing session stays open.',
          },
          {
            t: 'quiz',
            q: 'Which command lists every process listening on the network, with the owning program?',
            options: ['ls /var/log', 'sudo ss -tulpn', 'last -n 10', 'sudo lynis show'],
            answer: 1,
            why: 'ss -tulpn shows TCP and UDP listening sockets, numeric ports, and the process that owns each one.',
          },
          {
            t: 'quiz',
            q: 'Your backup script must never leave a half-written archive that looks complete. Which technique from L20 achieves this?',
            options: ['Write to a temp file, verify, then mv it into place with a trap to clean up', 'Run it as root', 'Compress twice', 'Use sleep between commands'],
            answer: 0,
            why: 'A rename within one filesystem is atomic, so the final name only ever points at a finished file; the trap removes leftovers on failure.',
          },
          {
            t: 'quiz',
            q: 'Juice Shop is running in Docker. What is the safest way to use it from your laptop?',
            options: ['Publish it on 0.0.0.0 and open the firewall', 'Bind to 127.0.0.1 on the server and use an SSH tunnel', 'Run it with --privileged', 'Put it on a public IP so it is easy to reach'],
            answer: 1,
            why: 'Loopback binding keeps it off the network, and the SSH tunnel gives you access through an already-authenticated, encrypted channel.',
          },
          { t: 'note', kind: 'info', v: 'Finished? Write a one-page README for your lab: what you installed, every hardening step, your lynis score before and after, and what you would do next. That document is a genuine portfolio piece. Then destroy the VM and rebuild it from your notes to prove they work.' },
          {
            t: 'sources',
            v: [
              { label: 'Docker security cheat sheet (OWASP)', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html', note: 'Checklist for running containers safely.' },
              { label: 'Debian wiki', url: 'https://wiki.debian.org/', note: 'Hardening, unattended-upgrades, and administration guides.' },
            ],
          },
        ],
      },
    ],
  },
]

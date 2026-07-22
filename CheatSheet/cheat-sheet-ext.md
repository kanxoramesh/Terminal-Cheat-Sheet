Whether you’re a pro or barely starting, this cheat sheet will help you with mastering Linux.

Press enter or click to view image in full size

Photo by Clark Tibbs on Unsplash
The following is a list of Linux terminal commands I’ve picked up and found useful over the years. It’s a great exercise to boot up your favorite distro, open the terminal and just try the commands at your own pace to get familiar with them and understand Linux better. I’m sure you’ll find this list useful whether you’re new to Linux or a veteran.

Note that some words used have the same meaning in the respective context (options = flags, directory = folder, execute = run, etc)

Also note that not all Linux distributions use exactly the same commands, but most if not all of them should work on any Linux distribution.

Good luck!

To open terminal: ctrl+alt+T
Terminal command are in most cases CASE SENSITIVE
you can use the up and down arrows to cycle between previously issued commands
man <insert any command here> — opens the instruction manual for that specific command
clear — clears everything written in the terminal so far
pwd — shows current path we’re in
default terminal path: /home/<username>
cd / — change directory to root
ls — list all files and directories in current path

ls COMMAND
lists content of directories
syntax: ls [options] [directory]
ls foldername/ — lists a folder in current path
ls / — show content of root directory
ls ~ — show content of home directory
ls .. — goes one folder backwards and shows content of directory
ls ../.. — goes two folders backwards and then lists content of directory
ls -l — lists all files and directories in long format
ls -a — lists hidden files and folders plus normal ones at path location
ls -al — long list and hidden file combo
ls -lS — sorts listed files and directories by size
ls foldername/*.html — lists all files with .html extension ( or whatver extension you write after * )
ls foldername/ *.* — lists all files in the selected folder
ls -lS > out.txt — outputs the result of the list command in a new file of your choice
ls -d */ -lists all directories at path location
man ls — shows instruction manual of ls command

cd COMMAND
changes current path to specified directory
syntax: cd [directory]
cd / — changes current directory to the root folder
cd ~ — changes current directory to home directory
cd .. — goes to the parent directory of the current working directory
cd foldername -changes current directory to foldername directory ( you can give absolute or relative path to the folder )
cd folder\ with\ spaces\ in\ name — changes current directory to folder with spaces in name
cd “folder with spaces in name” — changes current directory to folder with spaces in name
cd ‘folder with spaces in name’ — changes current directory to folder with spaces in name

cat COMMAND
displays, creates and combines text files
syntax: cat [options] [file1] [file2]
cat — echoes whatever input we write (ctrl + D returns to terminal)
cat textfile.txt — displays in the terminal the contents of textfile.txt
cat file1.txt file2.txt — displays in the terminal the contents fo file1.txt and file2.txt together
cat -b file.txt — displays in the terminal the contens of file.txt but it also adds line numbers to the lines that are not empty
cat -n file.txt — displays in the terminal the contens of file.txt but it also adds line numbers to all the lines
cat -s file.txt — displays in the terminal the contens of file.txt but it squeezes all blank spaces to one plank line
cat -E file.txt — displays in the terminal the contens of file.txt but it adds $ sign at the end of each line
man cat — opens manual page about the cat command and all of it’s parameters

I/O Redirection
definition: capturing the output of a file or program and redirect it as input to another file or program
< or > is used to define the direction of the output
cat > test.txt — allows you tu enter text in the terminal that will be outputed inside test.txt, overwriting it’s previous content, if any (press ctrl + D to return to terminal)
<< or >> are used to append to existing files/content
cat >> test.txt — allows you tu enter text in the terminal that will be outputed at the end of test.txt, without overwriting existing content
cat list1.txt list2.txt > out.txt — copies the content of list1.txt and list2.txt to out.txt, overwriting existing text in out.txt
ls -al > out.txt — adds the output of the ls command to out.txt, overwriting existing content

mkdir COMMAND
creates directories in linux file systems
mkdir foldername — creates a new directory in the current path named foldername
mkdir foldername/images — creates a new subdirectory in the foldername diretory
named images
mkdir -p foldername/images — creates a new director named foldername and adds a subdirectory to it named images
mkdir -p foldername/{images,video,audio} — creates a new directory named foldername and adds multiple subdirectories to it named images video and audio (do not add spaces after , in the curly brackets)

rm and rmdir COMMANDS
remove directories, directory structures or files
syntax: rmdir [options] [directoryname]
syntax: rm [options] [filename\directoryname]

rmdir foldername — removes folder named foldername from current path, if empty
rmdir foldername/images — removes folder named images from foldername directory, if empty
rmdir -p foldername/images — removes folder foldername and all of its subdirectories, if empty
rmdir -pv foldername/images — removes folder foldername and all of its subdirectories, if empty,while outputing verbose to the terminal, explaining what the command just did
rm -r foldername/images — removes folder named images from foldername directory, along with all the files it contains

cp COMMAND
copies files and/or folders from a location to another
syntax: cp [options] [source] [destination]
cp file1.txt file2.txt — copies the contint of file1.txt to file2.txt, if file2.txt does not exist it creates it
cp file1.txt file2.txt directory1 — copies both file1.txt and file2.txt to the directory1 folder
cp -i file1.txt file2.txt directory1 — copies both file1.txt and file2.txt to the directory1 folder, but if files already exists in directory, it asks for directive to overwrite
cp ../file1.txt ../file2.txt . — copies the content of file1.txt and file2.txt that are one lever up compared to current path,to current directory (using . as destination indicates to current directory)
cp -R dir1 dir3 — copies dir1 and all of its contents to dir3, if dir3 does not exist it creates it

mv COMMAND
moves files and/or folders from a location to another
syntax: mv [options] [source] [destination]
mv file1.txt file2.txt — moves the content of file1.txt into file2.txt, if it doesn’t exist it creates it (basically it renames file1.txt to file2.txt)
mv file1.txt dir1 — moves file1.txt to dir1 directory, if a file1.txt already exists there, it overwrites it
mv -i file1.txt dir1 — moves file1.txt to dir1 directory, if a file1.txt already exists there, it asks for permission to overwrite
mv dir1 dir2 — moves dir1 inside dir2, if dir2 does not exist, renams dir1 to dir2

less COMMAND
display text files or search for kewords/patterns inside text files
syntax: less [filename.txt]
less novel.txt — displays novel.txt in terminal in a readear-friendly format. You can use up and down arrow keys to navigate through text line by line or press space to advance to the next page, or B to go back one page. You can also press G to go to the end of the file, or type 1 and press G to go to the beginning. To search for a specific word type /word and press enter. To search for a specific word starting from the bottom of the text file type ?word and press enter.

touch COMMAND
creates new empty files or changes the timestamps on existing files
syntax: touch [filename.extension]
touch novel.txt — creates a new file named novel.txt, if the file already exists, it refreshes its timestamp

nano COMMAND
nano is a lightweight user-friendly text editor
nano can be used to create, edit or read files that contain text
nano file.txt — opens file.txt in nano editor. if the file does not exist it also creates it upon saving (ctrl + O)

sudo COMMAND
allow execution of commands as root (extra privilleges as superuser or administrator)
executing a command with sudo will require password, if any is set
syntax: sudo [command] [command arguments]

top COMMAND
provides a dynamic realtime view of your linux system
top is equivalent to the task manager in windows
it will refresh by itslef every 3 seconds, to adjust this time, press S
to filter out idle processes press I
to kill a running process press k and input the process id
kill COMMAND
commad used to kill processes
syntax: kill [options] [process pid]
use pidof [porcess] to determine the pid of a process
kill -KILL randomprocess — kills the randomprocess process, the -KILL flag takes extra masures to ensure the termination of the process (not recommended since it can lead to data loss or corruption)
kill -9 randomprocess -uses a sigkill to kill the randomprocess process, stronger than normal kill
to see all running processes as a list use the ps -ux command, for processes running for all users use ps -aux . You can also use ps -U [username] to see all running processes of a specific user

echo COMMAND
displays whatever you write, often usid in shell scripting allong with variables
syntax: echo [text]
echo hello world — displays hello world in the terminal, can be also used as echo “hello world”
to declare a variable use the following syntax: myvar=variablecontent
myvar=”Hello” -stores the text Hello in the myvar variable
echo $myvar — displays the content of the myvar variable
variables are available only for the current session of the terminal, if you close the terminal variables are discarded
echo -e [tex\tcontent] — the -e flag makes \ interpretable as a character, here \t will be interpreted as a backspace, displaying tex content

Write on Medium
file permissions
to see the specific permissions of a file, use the cd command to navigate to it’s containing folder and then use the ls -l command to see the file permissions of all the files in that folder
an example of file permission flags looks something like this:
-rw-rw-r — 1
where:
the first — represents the type of file, — meaning normal file, but it could also be d for directory or c for special file or b for binary special file
the next three characters rw- are the permissions for the owner of the file
the middle characters rw- are the permissions for the group the file belongs to
the last three r — are the permissions for everybody else
the 1 in the end stand for the symbolic links in the file

chmod COMMAND
changes the file permissions of a specific file
the three possible setting for permissions are:
r — for read
w — for write
x — for executable
syntax: chmod [owner/group/others] + or — [permission]
chmod o+x filename — adds the executable permission to the others
chmod g+x filename — adds the executable permission to the group
chmod u+x filename — adds the executable permission to the user(owner)
chmod ug+x filename — adds the executable permission to the user and the group
chmod g-rw filename — removes the read and write permission from the group
you can also change the permissions of a directory, to see it’s permissions use the following command: ls -ld [directoryname]
you can also set permissions in binary or octal system

bash scripting
bash scripting can be used to automate tasks or run software in a specific way.
to create a new bash script cd in the directory of your choice and execute :
nano myscript.sh
note that it is a good practice to add the .sh extension to shell scripts
depending on your linux distribution, you want to run which bash to determine the location of your bash (usually /bin/bash)
so, the first line in your script must call bash:
#!/bin/bash
to create a basic script we will add on the second line the following command:
ls -l
press ctrl+O to save the script and ctrl+X to exit nano
now, to be able to execute the script, you must give yourself execution permission to it:
chmod +x myscript.sh
then, in order to run it, cd to the containing directory and run ./myscript.sh

which COMMAND
it is used to return the path of a file or command
which ls — returns the location of the ls command

whatis COMMAND
returns the short description of a command from the manual page
whatis ls — returns : “ls — list directory contents”

useradd COMMAND
command used to create new users in linux
syntax: useradd [username] [flags]
the -m flag is used to also create a home folder for the new user
the -s flag allows the new user to use the shell provided after the flag
(ex: sudo useradd bob -s /bin/bash)
the -g flag assigns the user to the group you type after the flag
(ex: sudo useradd bill -g users)
NOTE: in order for the useardd command to work you need to provide the sudo argument before it
to set up the password for a specific user use the passwd command
(ex: sudo passwd bob)

userdel COMMAND
command used to delete users
syntax: userdel [flag] [user]
use the -r flag to also delete the user’s home folder
userdel -r tom — deletes the user tom and also his home folder

group management
you can use the groups command to see to which groups your current user is connected to
you can use cat /etc/groups command to list all groups on your operating system
you can use sudo groupadd [groupname] to add a new group to your list of groups
you can use sudo groupdel [groupname] to delete a group from your group list
to assign a user to a particular group, you can use the following command:
sudo gpasswd -a [username] [groupname]
to delete a user from a particular group, you can use the following command:
sudo gpasswd -d [username] [groupname]
.bashrc file
the .bashrc file is a script that is executed whenever a new terminal session is started
you can use nano .bashrc to edit the .bashrc script

viewing resources
df — reports the ammount of space on your drive used by your system
df -h — reports the ammount of space on your drive used by your system, in a human readable format
du — reports the ammount of space used by the files in the current folder
du -h — reports the ammount of space used by the files in the current folder in a human readable format
du -sh — reports the ammount of space used by the files in the current folder as a summary ( total occupied space )
free — reports the total memory, used, free, buffered and swap alike
free -m — reports the total memory, used, free, buffered and swap alike in megabytes (also -b -k -g -t for different units of measurement)

watch COMMAND
the watch command is used to run scripts or commands at regular intervals or repeteadly
syntax: watch [command]
by default the command will be executed every 2 seconds
press ctrl+C to exit this command
watch -n 0,5 free — executes the free command every 0,5 seconds (the -n flag allow setting the refresh time)

head and tail COMMANDS
used to print the first/last part of a file (by default the first 10 lines or the last 10 lines)
head boot.log — displays the first 10 lines of the boot.log file
tail -n3 boot.log — shows the last 3 lines of the boot.log file
tail -f boot.log — shows the last 10 lines of the boot.log file and actively refreshes them if they change, use ctrl+C to exit the command
you can add multiple files after head or tail command to view the first/last 10 lines of all of them at the same time

find COMMAND
commadn used to search for files in a directori hierarchy
syntax: find [/location_to_search] [ flags] [filename]
find /home/user -name test.sh — looks for test.sh in the user folder
you can use * as a wildcard, example:
find /home/user -name test.* — will look for files named test with any extension
if you don’t have permission to search in some folders, use the sudo command before find
find /home/user/ -mtime -3 — searches for files in the user directory created in the last 3 days

wc COMMAND
the wc command prints a cout for the number of lines/words/characters in a file
wc text.txt — returns the number of lines, words and characters in text.txt
you can use -w, -l or -c to display just specific parameters, not all 3

cal COMMAND
the cal command can be used to display conventionally formatted calendar in your terminal
cal — displays calendar in terminal
you can also use ncal for a different formatting of the calendar

date COMMAND
used to print out the system time or change the system time settings
date — will display the current date
date -s “11/20/2003 12:48:00” — sets the system time to 11/20/2003 12:48:00
how to run multiple terminal commands at once
you can use ; between commands to do this
example: ls ; pwd ; cal
you can also use && to run multiple commands at once
example: ls && pwd && cal
the difference between ; and && is that with ; the terminal will run all comands regardless if they succeed or not, while && will stop if one command returns an error
you can also use || to chain multiple commands, doing so will attemt to execute all commands until one of them is successful, then it stops

apt-get COMMAND
this command is used to install, remove or manage packages on debian-based linux distributions
for redhat-based distributions (ex: centOS) you will have to use the yum or dnf commands
you will generally need to use sudo before your apt-get command
sudo apt-get update — will resynchronise your local package files with the latest versions on the remote server
sudo apt-get install firefox — will install the latest version of firefox on your system
sudo apt-get remove firefox — will remove firefox from your system
sudo apt-get remove — purge firefox — will remove firefox from your system along with all of it’s configuration files
sudo apt-get autoremove — removes the packages that have been previously installed to satisfy the dependencies of some other packages but are no longer needed

ifconfig COMMAND
this command is used to view or change the network interface of your system
ifconfig — outputs network configuration information
sudo ifconfig eth0 up — enables eth0 as a means to connect to the internet
sudo ifconfig eth0 down — disables eth0 as a means to connect to the internet

tar COMMAND
this command is used to create modify compress/decompress files that are in the .tar format
syntax: tar [flags] [name of archive] [input file/folder]
tar -cvf test.tar test — will compress the test folder into an archive named test.tar
tar -xvf test.tar — will extract the test.tar archive
to extract/compress .tar.gz files also add the -z flag after -c
tar -czvf test.tar.gz test — will compress the test folder into an archive named test.tar.gz
tar -xzvf test.tar.gz — will extract the test.tar.gz archive

grep COMMAND
processes text line by line and prints any line that matches a specified word or pattern
grep command is CASE SENSITIVE by default
syntax: grep [flags] “keyword” file.txt
grep “options” file.txt — returns alll lines that contain the options keyword
to mkae grep case insensitive use the -i flag
to also print the line number use the -n flag
you can also use grep to search in multiple files at the same time
grep -n “options” file1.txt file2.txt file3.txt — returns alll lines from file1.txt file2.txt and file3.txt that contain the options keyword and their line number
you can also use * to search in all the files in the current path
you can also use the -v flag to search for lines that DO NOT contain a specific keyword or pattern

netstat COMMAND
this command is used to display network connections, routing tables and other network information on your system
netstat -a — shows all the connections that are available on your system
netstat -a | less — pipes the netstat command to less for a better way of displaying all the information
netstat -s — shows the network statistics
netstat -p — shows the network connections PID
netstat -n — shows the network numeric ports
netstat -c — shows the network status continously

| COMMAND
used to create a pipe from a command to another command
netstat -a | less — pipes the netstat command to less for a better way of displaying all the information
netstat -an | grep ‘:80’ — pipes the netstat command to grep to retrieve only the lines that contain “:80”

So there you have it! Mastering theese commands will help you to better understand Linux and it’s internal workings.

Stay determined!
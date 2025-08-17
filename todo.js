import fs from "fs";
const FILE = "tasks.json";
import chalk from "chalk";
import inquirer from "inquirer";

function loadTasks() {
    if (!fs.existsSync(FILE)) return[];
    const data = fs.readFileSync(FILE);
    return JSON.parse(data);
}

function saveTasks(tasks) {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

function showTasks(tasks) {
    console.log(chalk.blue("\nYour To-DO List:\n"));
    if (tasks.lenght === 0) {
        console.log("No tasks yet!\n");
    } else {
        tasks.forEach((task, i) => {
            const status = task.done ? chalk.green("[✓]") : chalk.red("[]");
            console.log(status + " " + (i + 1) + ". " + task.name);
        });
        console.log();
    }
}

function mainMenu() {
    const tasks = loadTasks();
    showTasks(tasks);

    inquirer
        .prompt([
            {
                type: "list",
                name: "action",
                message: "What do you want to do?",
                choices: ["Add Task", "Mark Task Done", "Delete Task", "Exit"],
            },
        ])
        .then((answers) => {
            switch (answers.action) {
                case "Add Task":
                    addTask(tasks);
                    break;
                case "Mark Task Done":
                    markDone(tasks);
                    break;
                case "Delete Task":
                    deleteTask(tasks);
                    break;
                default:
                    console.log("👋 Bye!");
                    process.exit();
            }
        });
}

function addTask(tasks) {
    inquirer.prompt([{ name: "name", message: "Enter task:" }]).then((ans) => {
      tasks.push({ name: ans.name, done: false });
      saveTasks(tasks);
      mainMenu();
    });
  }
  
  function markDone(tasks) {
    if (tasks.length === 0) return mainMenu();
  
    inquirer
      .prompt([
        {
          type: "list",
          name: "index",
          message: "Select task to mark done:",
          choices: tasks.map((t, i) => ({
            name: `${t.done ? "[✓]" : "[ ]"} ${t.name}`,
            value: i,
          })),
        },
      ])
      .then((ans) => {
        tasks[ans.index].done = true;
        saveTasks(tasks);
        mainMenu();
      });
  }
  
  function deleteTask(tasks) {
    if (tasks.length === 0) return mainMenu();
  
    inquirer
      .prompt([
        {
          type: "list",
          name: "index",
          message: "Select task to delete:",
          choices: tasks.map((t, i) => ({
            name: `${t.done ? "[✓]" : "[ ]"} ${t.name}`,
            value: i,
          })),
        },
      ])
      .then((ans) => {
        tasks.splice(ans.index, 1);
        saveTasks(tasks);
        mainMenu();
      });
  }

mainMenu();
  
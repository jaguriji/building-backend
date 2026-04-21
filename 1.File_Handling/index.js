console.log("File Handling in JavaScript!");
import {readFile,writeFile,appendFile,mkdir} from 'fs/promises';

// Read file content
const read_file = async (fileName) =>{
  const data = await readFile(fileName, 'utf-8');
  console.log("File content: ", data);
};

read_file('sample.txt');


//Create file
const create_file = async(fileName,content) =>{
  await writeFile(fileName, content);
  console.log("File created successfully!");
}

create_file('newfile.txt', 'This is a new file created using Node.js!');


//add content to file
const append_file = async(fileName,content) =>{
  await appendFile(fileName, content);
  console.log("Extra content added to file successfully!");
}

append_file('newfile.txt', '\nThis is additional content added to the file.');

//create directory: single level
const create_single_dir = async(dir) =>{
  await mkdir(dir);
  console.log("Directory created successfully!");
}

create_single_dir('src');


//create directory: tree structure: src/components/files
const create_dir = async(dir) =>{
  await mkdir(dir, { recursive: true });
  console.log("Directory created successfully!");
}

create_dir('src/components/files');
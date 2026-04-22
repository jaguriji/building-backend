console.log("Path Module in JavaScript!");
import path from 'path';

//Join two or more files
//const fullPath = path.join('folder1', 'folder2', 'file.txt');
//console.log("Full path: ", fullPath);

//absolute path
const absolutePath = path.resolve('folder1', 'folder2', 'file.txt');
console.log("Absolute path: ", absolutePath);

// get extension name
const extName = path.extname('resume.docx');
console.log("Extension name: ", extName);

if(extName === '.pdf'){
  console.log("This is a PDF file.");
}else{
  console.log("This is not a PDF file.");
}

// get base name
const baseName = path.basename('/home/user/documents/resume.docx');
console.log("Base name: ", baseName);

// get directory name
const dirName = path.dirname('/home/user/documents/resume.docx');
console.log("Directory name: ", dirName);
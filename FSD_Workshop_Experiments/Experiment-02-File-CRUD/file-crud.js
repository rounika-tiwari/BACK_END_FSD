// CRUD operations on a file using the fs module
// Run: node file-crud.js
const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, 'student.txt');

async function main() {
  // CREATE
  await fs.writeFile(filePath, 'Name: Aarav\nCourse: CSE\n');
  console.log('Created student.txt');

  // READ
  console.log('\nContent:\n' + await fs.readFile(filePath, 'utf8'));

  // UPDATE: add a line, then replace existing text
  await fs.appendFile(filePath, 'Semester: 5\n');
  const content = await fs.readFile(filePath, 'utf8');
  await fs.writeFile(filePath, content.replace('Course: CSE', 'Course: IT'));
  console.log('Updated content:\n' + await fs.readFile(filePath, 'utf8'));

  // DELETE
  await fs.unlink(filePath);
  console.log('Deleted student.txt');

  // Reading a deleted file fails with the code ENOENT
  try {
    await fs.readFile(filePath, 'utf8');
  } catch (err) {
    console.log(`Reading it again fails: ${err.code}`);
  }
}

main().catch(err => {
  console.error('File operation failed:', err.message);
  process.exitCode = 1;
});

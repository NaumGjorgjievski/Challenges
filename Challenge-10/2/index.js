let queue = [];
console.log(queue);

function enqueue(item) {
  return queue.push(item);
}

enqueue("Mile");
console.log(queue);

enqueue("Tosho");
console.log(queue);

enqueue("Cacko");
console.log(queue);

function dequeue() {
  return queue.shift();
}

dequeue();
console.log(queue);

dequeue();
console.log(queue);

dequeue();
console.log(queue);

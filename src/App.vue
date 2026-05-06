<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
const ceo = { name: 'Jamie', age: 40, reportsTo: null }
const manager = { name: 'Alice', age: 28, reportsTo: ceo }

const people = [
  ceo,
  manager,
  { name: 'Bob', age: 30, reportsTo: manager },
  { name: 'Eve', age: 28, reportsTo: ceo }
]

const peopleByManager = Map.groupBy(people, (person) => person.reportsTo)
console.log(peopleByManager)
export default {
  name: 'App'
}
</script>

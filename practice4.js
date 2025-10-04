//Instructions
//In this exercise, you’ll create 2D arrays, completing all of the tasks below.
//Tasks
//Challenge 1: Student Scores
//You need to organize scores for three students, each of whom has taken three
// tests. Create a 2D array named allScores where each inner array contains three
// test scores for a single student.
// 1. Write the code to create the allScores array with three inner arrays.
// 2. Each inner array should contain three numeric scores of your choice.
// Challenge 2: Build a Seating Grid
// You want to model three rows of seats in a theater with four seats per row. Create
// a 2D array called theaterSeating that has an outer array of three inner arrays,
// each inner array representing a row of four seat labels. (For instance, seat labels
// could be "A1", "A2", etc.)
// 1. Use nested array literals to define the structure.
// 2. Ensure each inner array has exactly four seat labels.
// Challenge 3: Form a Multi-Dimensional Contact List
// Create a 2D array named contactsList where each inner array represents one
// contact’s info. For now, store three pieces of information in each inner array, such
// as ["Name", "Email", "Phone"]. Create two of these inner arrays in
// contactsList.
// 1. Define the outer array contactsList.
// 2. Insert two inner arrays, each with three strings representing a contact’s
// details.
let allScores=[
    [93,77,86],//Student 1's test scores
    [22,77,63],//Student 2's test scores
    [99,88,96]//Student 3's test scores
];
let theaterSeating=[
    ["F1", "F2", "F3", "F4"],//F = Floor
    ["G1", "G2", "G3", "G4"],//G = General
    ["B1", "B2", "B3", "B4"]// B =Balcony
];
let contactsList=[
   ["Bobbie", "abc@net.com", "314-555-8694"]//One contact
   ["Susie", "abc2@net.com", "314-556-8694"]//Two contact
]//Why are these called challenges when this is th easiest assignment we've had, I'm confused, did I miss something?

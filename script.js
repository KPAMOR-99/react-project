// addform 
let addForm = document.getElementById('add-form')

//table for rendering exppenses
let expenseList = document.getElementById('expenses-list')

// had to call this outside the try function so that other functions can share this too, expecially the selected activated parts
let storedData = localStorage.getItem('expenses')
let existingExpenses = storedData ? JSON.parse(storedData) : [];

// html elements for rendering the spending figures
let creditBox = document.getElementById('total-credit')
let debitBox = document.getElementById('total-debit')
let differenceBox = document.getElementById('difference')


// render expense once the page is reloaded after existing expenses has been intitalised ofourse
document.addEventListener('DOMContentLoaded', renderExistingExpenses())


// for rendering total income, expenses and difference

function getTotalCredits(type) {
    let filtered = existingExpenses.filter(expense => expense.type === type);


    let totalCredit = 0

    filtered.forEach(credit => {
        totalCredit += credit.amount
    })
    return totalCredit
}
function getTotalDebits(type) {
    let filtered = existingExpenses.filter(expense => expense.type === 'debit');


    let totalDebit = 0

    filtered.forEach(debit => {
        totalDebit += debit.amount
    })
    return totalDebit
}
function getDifference() {
    let difference = getTotalCredits('credit') - getTotalDebits('debit')
    return difference
}


function renderTotalIncome() {
    creditBox.innerHTML = `
    ₦ ${getTotalCredits('credit')}
    `
}
renderTotalIncome()

function renderTotalExpenditures() {
    debitBox.innerHTML = `
    ₦ ${getTotalDebits('debit')}
    `
}
renderTotalExpenditures()

function renderDifference() {
    differenceBox.innerHTML = `
    ₦ ${getDifference()}
    `
}
renderDifference()




//validate form
function validateForm(description, amount, type, date) {
    if (description == '' || amount == '' || type == '' || date == '') {
        alert('all fields must be filled')
        return false
    }
    if (isNaN(parseFloat(amount))) {
        alert("Please enter numeric values only!");
        return false
    }
    return true

}

// to save expense to local storage 
function saveExpense(newExpense) {
    try {
        console.log('saveexpense strated')
        existingExpenses.push(newExpense)
        localStorage.setItem('expenses', JSON.stringify(existingExpenses))
        // console.log(existingExpenses);

        return true

    } catch (error) {
        console.log(error)
        return false
    }

}

// for rendering all existing expenses when page is reloaded
function renderExistingExpenses() {
    existingExpenses.forEach(expense => {
        expenseList.innerHTML += `
            <tr  class='single-expense'>
            <td><input type="checkbox" class="select-checkbox" /></td>
            <td>${expense.description}</td>
            <td>${expense.amount}</td>
            <td>${expense.type}</td>
            <td>${expense.date}</td>
            </tr >
        `
    })
}

// to render added expense from local storage to the expense list
function renderNewExpense(newExpense) {
    console.log(newExpense)

    expenseList.innerHTML += `
            <tr  class='single-expense'>
            <td><input type="checkbox" class="select-checkbox" /></td>
                <td>${newExpense.description}</td>
                <td>${newExpense.amount}</td>
                <td>${newExpense.type}</td>
                <td>${newExpense.date}</td>
            </tr >
        `

}

//expense constructor
function Expense(description, amount, type, date) {
    this.id = Date.now()
    this.description = description
    this.amount = parseFloat(amount)
    this.type = type
    this.date = date
}

// events listener for submitting form
addForm.addEventListener('submit', function (event) {
    event.preventDefault()

    //form data
    let form = document.forms['addForm']
    let description = form['description'].value
    let amount = form['amount'].value
    let date = form['date'].value
    //type handled differently because its radiobox
    const typeRadio = form.querySelector('input[name="type"]:checked');
    const type = typeRadio ? typeRadio.value : null;

    // validate entry
    if (!validateForm(description, amount, type, date)) {
        return;
    }
    console.log('form validated')


    //create expense object
    let newExpense = new Expense(description, amount, type, date);
    console.log(newExpense)

    if (saveExpense(newExpense)) {
        addForm.reset()
        console.log('form submitted successfully')
        renderNewExpense(newExpense)
    } else {
        console.log('saveexpensse didnt work so it didnt enter local sgtorage')
    }
    location.reload()
})




// for deletion i want there to be a selection mode so this is the logic now 
let isSelectionMode = false
let deleteBtn = document.getElementById('deleteSelectedBtn')
let checkboxes = Array.from(document.querySelectorAll('.select-checkbox'))

//signifies  all rows in the table i array form
let allExpenses = document.querySelectorAll('.single-expense')
let expenseArray = Array.from(allExpenses)


// store expenses to be remoed from local storage
let selectedExpenses = new Array();

// should activate selection for a row when doubleclicked
expenseArray.forEach((expense) => {
    expense.addEventListener('dblclick', () => {
        activateSelectionMode()
        const index = existingExpenses.indexOf(expense);
        console.log(`Row clicked at index: ${index} `);

        checkboxes.forEach((checkbox, index) => {
            checkbox.addEventListener('click', () => {
                console.log(existingExpenses[index])
                selectedExpenses.push(existingExpenses[index])
                console.log(selectedExpenses)
            })
        })
    })
})

// activate selection mode
function activateSelectionMode() {
    isSelectionMode = true;

    if (isSelectionMode) {
        checkboxes.forEach(checkbox => {
            checkbox.style.display = 'inline-block';
        })
    }
    deleteBtn.style.display = 'block';
}

// delete button event listener
deleteBtn.addEventListener('click', () => {
    existingExpenses = existingExpenses.filter(item => !selectedExpenses.includes(item))
    console.log(existingExpenses)
    localStorage.setItem('expenses', JSON.stringify(existingExpenses))
    location.reload()
})

const searchInput = document.querySelector('#search-input')
const searchBtn = document.querySelector('.search-btn')
const output = document.querySelector('.output')
const showMyContactsBtn = document.querySelector('.show-my-contacts')

// current contacts data
const contactDataBase = {
  john: {
    name: 'Johon',
    phone: 8606382938,
    email: 'john32@gmail.com'
  },

  marry: {
    name: 'Marry', 
    phone: 29382938383,
    email: 'marry29@gmaill.com'
  },

  manu: {
    name: 'Manu',
    phone: 8828323328,
    email: 'manu88@gmail.com'
  }
}

function gettingUserInput() {
  let userValue = searchInput.value.toLowerCase()
  if (!userValue) {
    console.log('Not any Contact')
    return
  }
  return userValue
}

function findingContactsData(choice) {
  for (let contact in contactDataBase) {
    let contactInfo = contactDataBase[contact]
    let contactName = contactInfo['name'].toLowerCase()
    if (contactName === choice) {
      console.log('find it')
      return [contactInfo['name'], contactInfo['phone']]
    }
  }
}


function gettingContacts() {
  // getting the user input value
  let userInput = gettingUserInput()
  // checking user input value is existed
  if (userInput) {
    let findResult = findingContactsData(userInput)
    if (!findResult) {
      console.log('No such contact')
    } else {
      output.textContent = `${findResult[0]}'s contact number is ${findResult[1]}`
    }
  }
  
}


searchBtn.addEventListener('click', (e) => {

  gettingContacts()
  // submit desabled while clicking
  e.preventDefault()
})
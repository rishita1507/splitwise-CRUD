const expenseForm=document.getElementById('expenseForm')
const titleControl=document.getElementById('expenseTitle')
const AmountControl=document.getElementById('expenseAmount')
const paidControl=document.getElementById('paidBy')
const categoryControl=document.getElementById('expenseCategory')
const splitBetweenControl=document.getElementById('splitBetween')
const ExpenseControl=document.getElementById('expenseDate')
// const expenseContainer = document.getElementById('expenseContainer')
const Addbtn=document.getElementById('submitBtn')
const updatebtn=document.getElementById('updateBtn')


let expenseArr = [
    {
        expenseId: 1,
        expenseTitle: "Dinner",
        expenseAmount: 1200,
        paidBy: "Rishita",
        expenseCategory: "Food",
        splitBetween: ["Rishita", "sharvari", "Revati"],
        expenseDate: "2026-12-01"
    },
    {
        expenseId: 2,
        expenseTitle: "Movie Tickets",
        expenseAmount: 900,
        paidBy: "Harsha",
        expenseCategory: "Entertainment",
        splitBetween: ["Harsha", "Rutuja"],
        expenseDate: "2026-12-02"
    },
    {
        expenseId: 3,
        expenseTitle: "Shopping",
        expenseAmount: 2500,
        paidBy: "Nishita",
        expenseCategory: "Shopping",
        splitBetween: ["Nishita", "Rishita", "Lahari"],
        expenseDate: "2026-12-02"
    },
    {
        expenseId: 4,
        expenseTitle: "Cab Booking",
        expenseAmount: 450,
        paidBy: "Ravi",
        expenseCategory: "Travel",
        splitBetween: ["Rahul", "Ravi"],
        expenseDate: "2026-12-03"
    },
    {
        expenseId: 5,
        expenseTitle: "Lunch",
        expenseAmount: 750,
        paidBy: "Priya",
        expenseCategory: "Food",
        splitBetween: ["Priya", "Aman", "Rahul"],
        expenseDate: "2026-12-04"
    }
];


// read
function createtable(arr){
    let result='';

    arr.forEach((ele ,i)=>{
        result+=`
        <tr id="${ele.expenseId}">
        <td>${i+1}</td>
        <td>${ele.expenseTitle}</td>
        <td>${ele.expenseAmount}</td>
        <td>${ele.paidBy}</td>
        <td>${ele.expenseCategory}</td>
        <td>${ele.splitBetween}</td>
        <td>${ele.expenseDate}</td>

        <td>
        <button class="btn btn-sm btn-outline-info" data-id="${ele.expenseId}" onclick="onEdit(this)">
        <i class="fa-solid fa-circle-plus me-2"></i>update Expense
        </button>
        </td>
        <td>
        <button class="btn btn-sm btn-outline-danger" data-id="${ele.expenseId}" onclick="onRemove(this)">
         <i class="fa-solid fa-rotate me-2"></i>delete Expense
        </button>
        </td>
        </tr>
        `
    })
    expenseContainer.innerHTML=result;
}
createtable(expenseArr)

// create
function onexpenseAdd(e){
    e.preventDefault();

    let expObj={
        expenseTitle:titleControl.value,
        expenseAmount:AmountControl.value,
        paidBy:paidControl.value,
        expenseCategory:categoryControl.value,
        splitBetween:splitBetweenControl.value,
        expenseDate:ExpenseControl.value,
        expenseId:crypto.randomUUID()
    }
    console.log(expObj)
    expenseArr.push(expObj)
    expenseForm.reset()
    createtable(expenseArr)

    swal.fire({
        title:`splitwise Added`,
        icon:'success',
        timer:3000
    })


}

// Edit
function onEdit(ele){
    let EDIT_ID=ele.getAttribute('data-id')
    console.log(EDIT_ID)

    let EDIT_OBJ= expenseArr.find(e=>{
        return e.expenseId == EDIT_ID
        
    })
    console.log(EDIT_OBJ)
    titleControl.value=EDIT_OBJ.expenseTitle,
    AmountControl.value=EDIT_OBJ.expenseAmount,
    paidControl.value=EDIT_OBJ.paidBy,
    categoryControl.value=EDIT_OBJ.expenseCategory,
    splitBetweenControl.value=EDIT_OBJ.splitBetween,
    ExpenseControl.value=EDIT_OBJ.expenseDate
    Addbtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')
    expenseForm.setAttribute('edit-id',EDIT_ID)

}

// update
function onexpUpdate(){
    let update_Id=expenseForm.getAttribute('edit-id')
    let update_Obj={
        expenseId:update_Id,
         expenseTitle:titleControl.value,
        expenseAmount:AmountControl.value,
        paidBy:paidControl.value,
        expenseCategory:categoryControl.value,
        splitBetween:splitBetweenControl.value,
        expenseDate:ExpenseControl.value,
    }
    console.log(update_Obj)
    let getIndex= expenseArr.findIndex(e=>{
        return e.expenseId == update_Id
    })
    expenseArr[getIndex]=update_Obj
    expenseForm.reset()
    Addbtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')
    expenseForm.removeAttribute('edit-id')
    createtable(expenseArr)

    swal.fire({
        title:`splitwise updated!!!`,
        icon:'success',
        timer:3000
    })

}
function onRemove(r){
    let getconfirm=confirm('Are you sure?')
    if(getconfirm){
        let REMOVE_ID=r.getAttribute('data-id');
        let removeIndex=expenseArr.findIndex(e=> e.expenseId == REMOVE_ID)
        expenseArr.splice(removeIndex,1)
        console.log(expenseArr)
        createtable(expenseArr)

    }
    swal.fire({
        title:`splitwise Deleted!!!!`,
        icon:'success',
        timer:3000
    })
}
expenseForm.addEventListener('submit',onexpenseAdd)
updatebtn.addEventListener('click',onexpUpdate)

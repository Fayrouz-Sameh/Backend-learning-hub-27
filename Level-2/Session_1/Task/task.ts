type ItemId = number | string;
type ItemCategory = "electronics"| "books" | "personal";
enum ItemStatus{
    lost = "LOST",
    found = "FOUND",
    returned = "Returned"
}

let status_: ItemStatus = ItemStatus.lost;
const id1 = 1;
const id2 = "2";
let category:ItemCategory = "electronics";
interface LostItem {
    id: ItemId;
    name: string;
    category: ItemCategory;
    status: ItemStatus;
    description?: string;
    readonly reporedAt: Date;
}



 const lostItem1:LostItem = {id:"1", name:"sunglass", category:"personal", status:ItemStatus.lost, reporedAt:new Date("2024-12-17T03:24:00")}
 const lostItem2:LostItem = {id:"2", name:"mobile phone", category:"electronics", status:ItemStatus.found, reporedAt:new Date("2025-08-05T08:45:00")}

const reportedItems: LostItem[]=[];
reportedItems[0]=lostItem1;
reportedItems.push(lostItem2);

const location_:[string, number]=["Building1", 1]
function reportItem(
    name_:string,
    category_:ItemCategory,
    id_:ItemId,
    status_:ItemStatus.lost
):LostItem{
    const currentDate: Date = new Date();

    const lostItem: LostItem ={
        id: id_,
        name: name_,
        category: category_,
        status: status_,
        reporedAt: currentDate
    };
    return lostItem;
}

function findItem(items:LostItem[], id_:ItemId){
    items.find(function(item:LostItem){
        if(id_ == item.id){
            return item;
        }else 
            return undefined;
    })
}

function chechId(id:ItemId):unknown{
    if(typeof id == "string" || typeof id == "number"){
        return id;
    }
}


function wrapInResponse<T>(value: T): T{

    return value;
}

console.log(wrapInResponse<LostItem>(lostItem1));
console.log(wrapInResponse<LostItem[]>(reportedItems))


const updatedItem:Partial<LostItem> ={
    id: 1,
    name: "book"
}
function updateItem(Item: Partial<LostItem>): Partial<LostItem>{
 
 return Item;
}


class RescueTeam{
    public readonly name: string;
    private listOfItems: LostItem [];

    constructor(name: string, listOfItems: LostItem[]) {
        this.name = name;
        this.listOfItems = listOfItems;
    }
    public addLostItem(item:LostItem){
        this.listOfItems.push(item);
    }
    public displayLostItems(){
        this.listOfItems.forEach(function(i){
            console.log(i)
        })
    }

}

const rescueTeam = new RescueTeam("team1", reportedItems);
rescueTeam.displayLostItems();


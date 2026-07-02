const fs=require('fs');
const path=require('path');
const rootdir=require('../utils/root');

const registerHome=[];

module.exports=class Home{
  constructor(houseName,price,location,rating,photoUrl){

    this.houseName=houseName;
    this.price=price;
    this.location=location;
    this.rating=rating;
    this.photoUrl=photoUrl;
    this.id=Math.random().toString();
  }

  save(){

    Home.fetchAll((registerHome)=>{
      registerHome.push(this);
      const filepath=path.join(rootdir,'data','home.json');
  
      fs.writeFile(filepath,JSON.stringify(registerHome),(err)=>{
        if(err){
          console.log("err");
        }
      })

    })
    

  }

  static fetchAll(callback){
    const filepath=path.join(rootdir,'data','home.json');
    // let home=[];
    fs.readFile(filepath,(err,data)=>{
    callback( err || !data || data.toString() =='' ? [] : JSON.parse(data));
    })
  }

  static fetchMyId(id,callback){
    Home.fetchAll((homes)=>{
      const house=homes.find((home)=>
        home.id== id
      );

      callback(house);

    })
  }


}








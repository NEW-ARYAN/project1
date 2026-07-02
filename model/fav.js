const fs=require('fs');
const path=require('path');

const rootdir=require('../utils/root');

const favPath=path.join(rootdir,'data','fav.json');

const favorite=[];
module.exports=class fav{


  static addFav(HouseId, callback) {
    fav.Fetchfav((favList) => {
      if (!favList.includes(HouseId)) {
        favList.push(HouseId);
        fs.writeFile(favPath, JSON.stringify(favList), (err) => {
          if (err) console.error("Write error:", err);
          callback();
        });
      } else {
        callback();
      }
    });
  }
  

  static Fetchfav(callback){
    fs.readFile(favPath,(err,data)=>{
      callback(err || !data || data.toString()=='' ? [] : JSON.parse(data));
    })
  }



}









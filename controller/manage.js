const fav = require("../model/fav");
const Home = require("../model/home");

let favorites=[];

exports.z1=(req,res)=>{

  console.log(req.url);
  res.render('add');

}

exports.z2=(req,res)=>{

  console.log(req.body);
  const {houseName,price,location,rating,photoUrl}=req.body;
  const home=new Home(houseName,price,location,rating,photoUrl);
  home.save();
  res.render('return');

}




exports.z3=(req,res)=>{

  res.render('error');

}


exports.z4=(req,res)=>{

  Home.fetchAll((h)=>{
    res.render('homes',{h});
  });
 
}



exports.z5=(req,res)=>{
  const HouseId=req.params.HomeId;
  console.log(HouseId);

  Home.fetchMyId(HouseId,(house)=>{
    if(!house){
     return  res.redirect('/home');
    }
    else{
      res.render('detail',{house:house});
    }

  })
}


exports.z6 = (req, res) => {
  fav.Fetchfav((fdetail) => {
    Home.fetchAll((registerHome) => {
      const f = fdetail
        .map(HouseId => registerHome.find(home => home.id == HouseId))
        .filter(home => home !== undefined); // 💡 remove undefined
      console.log("favorites:", f);
      res.render('fav', { registerHome: f });
    });
  });
};


exports.z7 = (req, res) => {
  const HouseId = req.body.id;
  fav.addFav(HouseId, () => {
    res.redirect('/favorites');
  });
};












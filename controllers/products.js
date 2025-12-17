const getAllProducts = async (req,res) => {
    res.status(200).json({msg:"This is Avinash"});
};
const getAllProductstesting = async(req,res) => {
    res.status(200).json({msg :"this is testing"});
};
module.exports = {getAllProducts,getAllProductstesting};
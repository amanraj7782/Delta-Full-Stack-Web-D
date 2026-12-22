const Listing = require("../models/listing") ;


module.exports.index = async (req, res) => {
    let alllistings = await Listing.find({});
    res.render("./listings/index.ejs", { alllistings });
} ;


module.exports.rendernewform =  (req, res) => {
    res.render("./listings/newpost.ejs");
}


module.exports.showlisting = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for Does not exist!");
        return res.redirect("/listings");
    }
    res.render("./listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {
    let {  id } = req.params;
    const dataa = await Listing.findById(id);
    if( !dataa){
        req.flash("error","Listing you requested for Does not exist!");
        return res.redirect("/listings") ;
    }
    res.render("./listings/edit.ejs", { dataa });
};

module.exports.renderEdit = async (req, res) => {
    if (!req.body.listing) {
      throw new ExpressError(404, "Send valid data for listing");
    }
    let { id } = req.params;
    const updatedlisting = req.body.listing;
    await Listing.findByIdAndUpdate(id, { ...updatedlisting });
    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${id}`);
  };

  module.exports.updateListing = async (req, res) => {
    let url = req.file.path ;
    let filename= req.file.filename ;
    // console.log(url,"..",filename) ;
    const newpost = new Listing(req.body.listing);
    newpost.owner = req.user._id ;
    newpost.image = {url,filename} ;
    await newpost.save();
    req.flash("success","New Listing Created!") ;
    res.redirect("/listings");
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};
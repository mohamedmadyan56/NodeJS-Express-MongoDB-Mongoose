const Tour = require("./../Models/tourModels");
const APIFeatures = require("./../Utils/apiFeatures");
// ==================== ALIAS TOP TOURS ====================
exports.aliasTopTours = (req, res, next) => {
  req.query.limit = "5";
  req.query.sort = "-ratingsAverage,price";
  req.query.fields = "name,price,ratingsAverage,summary,difficulty";
  next();
};

// ==================== APIFeatures CLASS ====================

// ==================== GET ALL TOURS ====================
exports.getAllTours = async (req, res) => {
  try {
    // استخدم جميع الميزات مع method chaining
    const features = new APIFeatures(Tour.find(), req.query)
      .filter()
      .sort()
      .limitFields()
      .paginate();

    const tours = await features.query;

    res.status(200).json({
      status: "success",
      result: tours.length,
      data: { tours },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

// ==================== GET TOUR BY ID ====================
exports.getTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) {
      return res.status(404).json({
        status: "fail",
        message: "No tour found with this ID",
      });
    }
    res.status(200).json({
      status: "success",
      data: { tour },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

// ==================== CREATE TOUR ====================
exports.createTour = async (req, res) => {
  try {
    const newTour = await Tour.create(req.body);
    res.status(201).json({
      status: "success",
      data: { tour: newTour },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

// ==================== UPDATE TOUR ====================
exports.updateTour = async (req, res) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // يرجع النسخة المحدثة
      runValidators: true, // يشغّل validators من schema
    });
    if (!tour) {
      return res.status(404).json({
        status: "fail",
        message: "No tour found with this ID",
      });
    }
    res.status(200).json({
      status: "success",
      data: { tour },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

// ==================== DELETE TOUR ====================
exports.deleteTour = async (req, res) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);
    if (!tour) {
      return res.status(404).json({
        status: "fail",
        message: "No tour found with this ID",
      });
    }
    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getTourStates = async (req, res) => {
  try {
    const stats = await Tour.aggregate([
      {
        $match: { ratingsAverage: { $gte: 4.5 } },
      },
      {
        $group: {
          _id: null,
          avgRating: { $avg: "$ratingsAverage" },
          avgPrice: { $avg: "$price" },
          minPrice: { $min: "$price" },
          maxPrice: { $max: "$price" },
        },
      },
    ]);

    res.status(200).json({
      status: "success",
      data: { stats },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};



exports.getMonthlyPlan = async (req,res)=>{
  try{
    const year = req.params.year * 1;
    const plan = await Tour.aggregate([
      {
        $unwind:'$startDates'
      },{
        $match:{startDates:{$gte:new Date(`${year}-01-01`)}}
      }
    ]);
     res.status(200).json({
      status: "success",
      data: { plan },
    });

    

  }catch(err){
     res.status(404).json({
      status: "fail",
      message: err.message,
    });

  }
}
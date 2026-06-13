import Tip from '../models/Tip.js';

export const getTips = async (req, res) => {
  try {
    const { category } = req.query;
    let query = { isActive: true };

    if (category) query.category = category;

    const tips = await Tip.find(query).sort({ order: 1, createdAt: -1 });

    res.json({
      success: true,
      count: tips.length,
      data: tips
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const createTip = async (req, res) => {
  try {
    const tip = await Tip.create(req.body);

    res.status(201).json({
      success: true,
      data: tip
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const updateTip = async (req, res) => {
  try {
    let tip = await Tip.findById(req.params.id);

    if (!tip) {
      return res.status(404).json({ success: false, message: 'النصيحة غير موجودة' });
    }

    tip = await Tip.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: tip
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const deleteTip = async (req, res) => {
  try {
    const tip = await Tip.findById(req.params.id);

    if (!tip) {
      return res.status(404).json({ success: false, message: 'النصيحة غير موجودة' });
    }

    await tip.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف النصيحة بنجاح'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

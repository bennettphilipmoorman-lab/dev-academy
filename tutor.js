// Intentionally disabled until a production safety and cost-control review.
module.exports = async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  return res.status(503).json({error:'The integrated tutor is not enabled yet. Use Copy lesson + tutor prompt to get help in your own AI assistant.'});
};

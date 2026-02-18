import React from "react";

const customTooltip = ({ feature }) => {
  return (
    <div className="w-56 text-center bg-black/80 px-4 py-3 border border-white/20 rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.9)] text-slate-100 text-sm">
      <strong className="block text-[#cfff04] mb-1">
        {feature.properties.name}
      </strong>
      <span className="text-xs text-slate-300">Date visited</span>
      <div className="mt-2 text-xs text-slate-100">
      {Array.isArray(feature.value) ? ( 
        <ul className="space-y-1"> 
            {feature.value.map((dateRange, index) => ( 
                <li key={index}>{dateRange}</li> 
            ))} 
        </ul> 
        ) : ( 
        <div>{feature.value}</div>
        )}
      </div>
    </div>
  );
}

export default customTooltip;
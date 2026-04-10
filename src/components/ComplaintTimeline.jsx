const stages = [
  "submitted",
  "verified",
  "assigned",
  "in_progress",
  "resolved"
];

function ComplaintTimeline({ status }) {

  return (

    <div style={{marginTop:"30px"}}>

      <h3>Complaint Progress</h3>

      <div style={{display:"flex", alignItems:"center"}}>

        {stages.map((stage, index) => {

          const active = stages.indexOf(stage) <= stages.indexOf(status);

          return (

            <div
              key={stage}
              style={{
                display:"flex",
                alignItems:"center"
              }}
            >

              <div
                style={{
                  width:"40px",
                  height:"40px",
                  borderRadius:"50%",
                  background: active ? "#2ecc71" : "#ccc",
                  color:"white",
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center"
                }}
              >
                ✓
              </div>

              <span style={{margin:"0 10px"}}>
                {stage.replace("_"," ")}
              </span>

              {index !== stages.length - 1 && (
                <div
                  style={{
                    width:"60px",
                    height:"3px",
                    background: active ? "#2ecc71" : "#ccc"
                  }}
                />
              )}

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default ComplaintTimeline;
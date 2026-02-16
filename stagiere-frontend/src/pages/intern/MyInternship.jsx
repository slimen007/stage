import React, { useEffect, useState } from "react";
import { Paper, Typography } from "@mui/material";
import Page from "../../components/Page";
import { api } from "../../api/axios";
import { EP } from "../../api/endpoints";

export default function MyInternship() {
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await api.get(EP.internships + "/me");
      setData(res.data);
    })();
  }, []);

  return (
    <Page title="My Internship" subtitle="Your internship details">
      <Paper sx={{ p: 2 }}>
        {!data ? (
          <Typography sx={{ opacity: 0.8 }}>Loading...</Typography>
        ) : (
          <>
            <Typography variant="h6" sx={{ fontWeight: 900 }}>{data.title}</Typography>
            <Typography sx={{ opacity: 0.8, mt: 1 }}>Status: {data.status}</Typography>
            <Typography sx={{ opacity: 0.8 }}>Start: {data.start_date}</Typography>
            <Typography sx={{ opacity: 0.8 }}>End: {data.end_date}</Typography>
            <Typography sx={{ opacity: 0.8, mt: 1 }}>Company: {data.company?.name || data.company_id}</Typography>
            {data.supervisor && (
              <Typography sx={{ opacity: 0.8 }}>Supervisor: {data.supervisor.full_name}</Typography>
            )}
          </>
        )}
      </Paper>
    </Page>
  );
}

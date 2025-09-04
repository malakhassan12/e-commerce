import IconButton from "@mui/material/IconButton";
import Grid from "@mui/material/Grid";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

export default function Count({ id, count, onChange }) {
  return (
    <>
      <Grid
        size={4}
        container
        sx={{ justifyContent: "center", alignItems: "center" }}
      >
        <IconButton
          sx={{ border: "1px solid #ccc" }}
          onClick={() => count > 1 && onChange(id, count - 1)}
        >
          <RemoveIcon />
        </IconButton>
      </Grid>

      <Grid
        size={4}
        container
        sx={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        <p style={{ margin: 0, height: "100%", lineHeight: "1.9" }}>
          <b>{count}</b>
        </p>
      </Grid>

      <Grid
        size={4}
        container
        sx={{ justifyContent: "center", alignItems: "center" }}
      >
        <IconButton
          sx={{ border: "1px solid #ccc" }}
          onClick={() => onChange(id, count + 1)}
        >
          <AddIcon />
        </IconButton>
      </Grid>
    </>
  );
}

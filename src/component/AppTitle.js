import { FaWallet } from "react-icons/fa";

export default function AppTitle() {
    return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <FaWallet style={{ fontSize: 40, color: "#1976d2", marginRight: 8 }} />
            <h2 style={{ fontWeight: "bold", color: "#1976d2" }}>Quản Lý Thu Chi</h2>
        </div>
    );
}

const colors = ["#9BBEED", "#519259", "#F6B2D7", "#FFCE45", "#EFDFD8", "#316B83", "#F39189", "#046582"];

const getColorFromCluster = cluster => {
    return colors[cluster] || "#dd4854";
};

export default getColorFromCluster;

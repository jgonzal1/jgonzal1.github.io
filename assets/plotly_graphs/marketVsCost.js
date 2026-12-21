window.PLOTLYENV = window.PLOTLYENV || {};
if (document.getElementById("marketVsCost")) {
    Plotly.newPlot(
        "marketVsCost",
        market_vs_cost_scatters,
        {
            "autosize": false,
            "height": 288,
            "hovermode": "closest",
            "width": 600,
            "margin": {
                "t": 30, "r": 15, "b": 40, "l": 0, "pad": 0
            },
            "template": plotly_template,
            "xaxis": {
            "anchor": "y",
            "domain": [0.0, 1.0],
            "mirror": "ticks",
            "nticks": 8,
            "range": ["2025-08-09 10:48:00", "2026-12-18 13:12:00"],
            "showgrid": true,
            "showline": true,
            "side": "bottom",
            "tickfont": { "size": 10.0 },
            "tickangle": 45,
            "ticks": "inside",
            "type": "date",
            "zeroline": false,
            "tickmode": "array",
            "tickvals": [
                "2025-09-01T00:00:00.000000000",
                "2025-09-22T00:00:00.000000000",
                "2025-10-13T00:00:00.000000000",
                "2025-11-03T00:00:00.000000000",
                "2025-11-24T00:00:00.000000000",
                "2025-12-15T00:00:00.000000000",
                "2026-01-05T00:00:00.000000000",
                "2026-01-26T00:00:00.000000000",
                "2026-02-16T00:00:00.000000000",
                "2026-03-09T00:00:00.000000000",
                "2026-03-30T00:00:00.000000000",
                "2026-04-20T00:00:00.000000000",
                "2026-05-11T00:00:00.000000000",
                "2026-06-01T00:00:00.000000000",
                "2026-06-22T00:00:00.000000000",
                "2026-07-13T00:00:00.000000000",
                "2026-08-03T00:00:00.000000000",
                "2026-08-24T00:00:00.000000000",
                "2026-09-14T00:00:00.000000000",
                "2026-10-05T00:00:00.000000000",
                "2026-10-26T00:00:00.000000000",
                "2026-11-16T00:00:00.000000000"
            ],
            "tickformat": "%y%m%d(%a)",
            "gridcolor": "rgba(255,255,255,0.5)"
            },
            "yaxis": {
                "anchor": "x",
                "domain": [0.0, 1.0],
                "dtick": 10000.0,
                "tickformat": "~s", // `${\d}k`
                "mirror": "ticks",
                "range": [0.0, 124474.90],
                "showgrid": true,
                "showline": true,
                "side": "left",
                "tick0": 0.0,
                "tickfont": { "size": 10.0 },
                "ticks": "inside",
                "type": "linear",
                "zeroline": false,
                "title": {
                    "text": "Market value (\u20ac)", // €
                    "font": { "color": "#000000", "size": 10.0 }
                },
                "gridcolor": "rgba(255,255,255,0.5)"
            },
            "shapes": [
                {
                    "line": {
                    "color": "rgba(220, 225, 162, 1)",
                    "dash": "solid",
                    "width": 1.5
                    },
                    "type": "line",
                    "x0": 0.50,
                    "x1": 0.53,
                    "xref": "paper",
                    "y0": 0.24,
                    "y1": 0.24,
                    "yref": "paper"
                },
                {
                    "line": {
                    "color": "rgba(220, 225, 162, 1)",
                    "dash": "dash",
                    "width": 1.5
                    },
                    "type": "line",
                    "x0": 0.50,
                    "x1": 0.53,
                    "xref": "paper",
                    "y0": 0.18,
                    "y1": 0.18,
                    "yref": "paper"
                },
                {
                    "line": {
                    "color": "rgba(211, 216, 136, 1)",
                    "dash": "dash",
                    "width": 1.5
                    },
                    "type": "line",
                    "x0": 0.50,
                    "x1": 0.53,
                    "xref": "paper",
                    "y0": 0.13,
                    "y1": 0.13,
                    "yref": "paper"
                },
                {
                    "line": {
                    "color": "rgba(175, 218, 152, 1)",
                    "dash": "dash",
                    "width": 1.5
                    },
                    "type": "line",
                    "x0": 0.50,
                    "x1": 0.53,
                    "xref": "paper",
                    "y0": 0.07,
                    "y1": 0.07,
                    "yref": "paper"
                }
            ],
            "annotations": [
                {
                    "align": "left",
                    "font": { "color": "white", "size": 10.0 },
                    "opacity": 1,
                    "showarrow": false,
                    "text": "market",
                    "x": 0.58,
                    "xanchor": "left",
                    "xref": "paper",
                    "y": 0.21,
                    "yanchor": "bottom",
                    "yref": "paper"
                },
                {
                    "align": "left",
                    "font": { "color": "white", "size": 10.0 },
                    "opacity": 1,
                    "showarrow": false,
                    "text": "regr_market",
                    "x": 0.58,
                    "xanchor": "left",
                    "xref": "paper",
                    "y": 0.15,
                    "yanchor": "bottom",
                    "yref": "paper"
                },
                {
                    "align": "left",
                    "font": { "color": "white", "size": 10.0 },
                    "opacity": 1,
                    "showarrow": false,
                    "text": "log_regr_market",
                    "x": 0.58,
                    "xanchor": "left",
                    "xref": "paper",
                    "y": 0.10,
                    "yanchor": "bottom",
                    "yref": "paper"
                },
                {
                    "align": "left",
                    "font": { "color": "white", "size": 10.0 },
                    "opacity": 1,
                    "showarrow": false,
                    "text": "k=0.025, asynth=113159.0",
                    "x": 0.58,
                    "xanchor": "left",
                    "xref": "paper",
                    "y": 0.04,
                    "yanchor": "bottom",
                    "yref": "paper"
                }
            ],
            "showlegend": false,
            "font": { "color": "white" },
            "legend": { "font": { "color": "white", "size": 15 } },
            "title": { "text": "Market vs cost over time (until 261126)" },
            "plot_bgcolor": "black",
            "paper_bgcolor": "black"
        },
        { "responsive": true }
    )
}
else {
    console.error("Div with id 'marketVsCost' not found.");
};
window.PLOTLYENV=window.PLOTLYENV || {};
if (document.getElementById("twrrFinInv")) {
    Plotly.newPlot(
        "twrrFinInv",
        twror_fin_inv,
        {
            "autosize": false,
            "height": 288,
            "hovermode": "closest",
            "width": 600,
            "margin": {
                "t": 30, "r": 15, "b": 0, "l": 0, "pad": 0
            },
            "template": plotly_template,
            "xaxis": {
            "anchor": "y",
            "domain": [0.0, 1.0],
            "mirror": "ticks",
            "nticks": 8,
            "range": ["2025-07-07 21:36:00", "2026-12-20 02:24:00"],
            "showgrid": true,
            "showline": true,
            "side": "bottom",
            "tickfont": { "size": 10.0 },
            "tickangle": 45,
            "ticks": "inside",
            "type": "date",
            "zeroline": false,
            "title": { "text": "Date", "font": { "color": "#000000", "size": 10.0 } },
            "tickmode": "array",
            "tickvals": [
                "2025-08-01T00:00:00.000000000",
                "2025-08-22T00:00:00.000000000",
                "2025-09-12T00:00:00.000000000",
                "2025-10-03T00:00:00.000000000",
                "2025-10-24T00:00:00.000000000",
                "2025-11-14T00:00:00.000000000",
                "2025-12-05T00:00:00.000000000",
                "2025-12-26T00:00:00.000000000",
                "2026-01-16T00:00:00.000000000",
                "2026-02-06T00:00:00.000000000",
                "2026-02-27T00:00:00.000000000",
                "2026-03-20T00:00:00.000000000",
                "2026-04-10T00:00:00.000000000",
                "2026-05-01T00:00:00.000000000",
                "2026-05-22T00:00:00.000000000",
                "2026-06-12T00:00:00.000000000",
                "2026-07-03T00:00:00.000000000",
                "2026-07-24T00:00:00.000000000",
                "2026-08-14T00:00:00.000000000",
                "2026-09-04T00:00:00.000000000",
                "2026-09-25T00:00:00.000000000",
                "2026-10-16T00:00:00.000000000",
                "2026-11-06T00:00:00.000000000"
            ],
            "tickformat": "%y%m%d(%a)",
            "gridcolor": "rgba(255, 255, 255, 0.5)"
            },
            "yaxis": {
            "anchor": "x",
            "domain": [0.0, 1.0],
            "dtick": 2.0,
            "mirror": "ticks",
            "range": [0.0, 25.0],
            "showgrid": true,
            "showline": true,
            "side": "left",
            "tick0": 0.0,
            "tickfont": { "size": 10.0 },
            "ticks": "inside",
            "ticksuffix": "%",
            "type": "linear",
            "zeroline": false,
            "title": {
                "text": "Time-weighted rate of return (%)",
                "font": { "color": "#000000", "size": 10.0 }
            },
            "gridcolor": "rgba(255, 255, 255, 0.5)"
            },
            "annotations": [
            {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "twr_pct",
                "x": 0.776,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.88,
                "yanchor": "bottom",
                "yref": "paper"
            },
            {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "k=0.025, asynth=17.7",
                "x": 0.776,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.88,
                "yanchor": "bottom",
                "yref": "paper"
            },
            {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "regr_twr",
                "x": 0.776,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.66,
                "yanchor": "bottom",
                "yref": "paper"
            }
            ],
            "showlegend": false,
            "font": { "color": "white" },
            "legend": { "font": { "color": "white", "size": 15 } },
            "title": { "text":
                "Time-weighted RoR fin. invs. portfolio (until 261126)"
            },
            "plot_bgcolor": "black",
            "paper_bgcolor": "black"
        },
        {"responsive": true}
    )
};

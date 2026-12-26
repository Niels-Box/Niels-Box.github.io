As the end of the year approaches, analysts and investment banks traditionally publish their top stock picks for the year ahead. These are companies they have studied closely and expect to outperform the market, or perhaps make a comeback after falling out of favour. This year, I decided to join the tradition myself. However, rather than relying on my own stock research, I handed the selection process over to a machine learning model: a Random Forest.

A Random Forest works by combining the predictions of many individual decision trees. Each tree is trained on a different random selection of the data, and their predictions are combined to arrive at a final forecast. This approach helps prevent the model from relying too heavily on the patterns identified by a single decision tree. One of the main advantages of machine learning is its ability to work with large numbers of variables simultaneously. Rather than manually selecting indicators that could influence future stock performance. The model identifies the patterns and relationships in the data itself.

## The stock picks for 2027

The model's top five stock picks for 2027 are presented below, divided into four groups based on their historical volatility. I use volatility as the basis for this classification because, as the backtesting results later in this article will show, the model generally assigns higher expected returns to more volatile stocks. This does not necessarily mean that these stocks are better investments. Higher expected returns come with greater uncertainty, and the range of possible outcomes is much wider. In other words, the model may identify some spectacular winners, but it can also be spectacularly wrong.

The table shows a high difference in the expected returns of the various groups. The equally weighted portfolio of stocks with historical volatility above 75% has an expected return of 81.1%, compared with 64.6% for the 50%–75% volatility group. Almost perfectly, the rule applies that stocks in the lower-volatility groups would not be selected in higher-volatility groups. Except for Coinbase (COIN), which ranks fifth in terms of expected return across the entire stock universe. When reviewing all the stocks, there is no single theme connecting all the selected companies. However, many share characteristics such as high market sensitivity (beta) and pronounced price momentum, either positive or negative. At the end of this article, information will be included about which variables are the drivers behind the predictions.

**Table 1: An overview of the stock picks for 2027**

|  | Volatility &gt; 75% | 50%&gt; Volatility &lt; 75% | 30% &gt; Volatility &lt; 50% | Volatility &lt; 30% |
|---|---|---|---|---|
| **Predicted return of EW portfolio** | 84,7% | 69,1% | 46,2% | 26,4% |
| 1 | MSTR | COIN | CPNG | JPM |
| 2 | ASTS | FICO | BSX | KHC |
| 3 | RKLB | NET | FISV | LYV |
| 4 | CRWV | RDDT | CNC | GILD |
| 5 | MRNA | GFS | F | TDG |

*Table 1 shows the five highest-ranked stocks for each historical volatility category. Volatility is calculated using the year preceding the forecast. The expected portfolio return represents the average predicted return of the five stocks, assuming equal weighting. Expected and realized returns are measured from 22 December 2026 to 22 December 2027*

## A short explanation of the model

To better understand how the ranking is made and before looking at the model's previous performance, it is worth explaining how the stock selection process works. The model I use is a Random Forest. Its performance depends on several settings, such as the number of decision trees and the maximum number of variables each tree can consider when making a decision. The dataset initially contained more than 100 variables, covering three broad categories:

- Macroeconomic indicators: for instance, interest rates, liquidity conditions and broader economic developments.
- Technical indicators: for instance, historical returns, price momentum and volatility.
- Fundamental indicators: for instance, valuation, profitability and other company-specific financial metrics.

The model is trained using seven years of historical data. The first five years are used to train the Random Forest with different parameter configurations, while the subsequent two years serve as validation data to identify the most suitable configuration. The selected model is then evaluated on out-of-sample data it has not previously encountered. The investment universe consists of approximately 350 of the largest US-listed companies by market capitalization that have been listed for at least 1 year.

## Evaluation of the stock picks of 2026

An important part of making predictions is evaluating how well previous forecasts turned out. Unfortunately, this is often overlooked when analysts and investment banks publish their latest stock recommendations. Rather than simply presenting a new list of favourites, I believe it is important to look back and see whether the previous predictions actually delivered. For the 2026 recommendations, I applied exactly the same approach as for the 2027 picks. Stocks were ranked based on their predicted returns and divided into four groups according to their historical volatility.

As mentioned before, the model assigned higher expected returns to the more volatile groups. The top five stocks in the highest-volatility category had an average predicted return of 110.3%, compared with just 24.7% for the lowest-volatility group. These predicted returns should always be taken with a grain of salt. Forecasting individual stock returns is notoriously difficult, and even sophisticated models struggle to explain any of the variation in future returns. Stock prices are influenced by countless factors, which are in efficient markets already correctly reflected in asset prices. That does not necessarily make these models useless. Even if predicting the exact return of an individual stock is difficult, a model can still be useful for ranking stocks and identifying those with a relatively attractive outlook.

**Table 2: An overview of the stock picks for 2026**

|  | Volatility &gt; 75% | 50%&gt; Volatility &lt; 75% | 30% &gt; Volatility &lt; 50% | Volatility &lt; 30% |
|---|---|---|---|---|
| **Predicted return of EW portfolio** | 110.3% | 91,8% | 57,9% | 24.7% |
| 1 | RKLB: - 24.9% | MRNA: 609,6% | SNOW: 30,0% | CAH:  33,9% |
| 2 | SYM: - 41,8% | PLTR: 5.9% | NO: 3.3% | CCI : 10,1% |
| 3 | MSTR: -63.5% | IN: 179.3% | RBLX: -5,2% | MCK:  31,3% |
| 4 | ASTS:  -63,4% | CIS: -37.0% | CRWD: 111.6% | SST:  21,7% |
| 5 | BE:  120,1% | CIEN: 16.1% | NTRA: 35.6% | JPM: -3,4% |
| **Achieved return of EW portfolio** | -14,7% | 154.8% | 35,1% | 18.7% |

*Table 2 shows the five highest-ranked stocks for each historical volatility category. The expected and realized returns are calculated from 22 December 2025 to 22 December 2026.*

The actual results illustrate just how unpredictable stock picking can be. The highest-volatility portfolio, despite having the highest expected return, ended up losing 14.7%. Meanwhile, the portfolio with volatility between 50% and 75% delivered an outstanding return of 154.8%. The individual stock performances tell an interesting story. Some stock picks were outstanding. Moderna (MRNA) surged by 609.6%, while Micron (MU) and Bloom Energy (BE) also delivered exceptional returns. On the other hand, several stocks in the highest-volatility category suffered substantial losses.

Of course, the model could not have known that Moderna would advance its personalized melanoma vaccine into FDA priority review, or that the AI investment boom would drive unprecedented demand for Micron's memory chips. These developments played a major role in their share price performance. This share of luck, together with the high number of stocks that actually had negative returns, shows that blindly following the model's predictions would be unwise. Besides, the fact that the highest-volatility stocks generally had higher expected returns did not imply that they also had higher realized returns. Interestingly, the lowest-volatility portfolio was relatively stable compared with the other groups. It had no major negative outliers and contained only one stock with a negative return. Its equal-weighted return of 18.7% also outperformed the S&P 500 by approximately 7 percentage points.

## Performance over multiple years

One year of results is ofcourse not enough to draw conclusions about the model's performance. To get a better picture, I also made stock selections for 2024 and 2025 using the same methodology. Figure 1 shows the cumulative performance of the equal-weighted portfolios across the four volatility categories, alongside the S&P 500.

<img width="747" height="357" alt="image" src="https://github.com/user-attachments/assets/a5973c8e-068c-4cf4-b3ba-0bf56fd0f2ee" />

*Figure 1: Cumulative returns of equal-weighted portfolios grouped by historical stock volatility for the 2024, 2025 and 2026 recommendations, compared with the S&P 500.*

The results suggest that simply selecting the most volatile stocks is not necessarily the best strategy. Although the highest-volatility portfolio outperformed the broader market, the other volatility categories delivered considerably better results. The portfolio consisting of stocks with volatility between 50% and 75% achieved the highest overall return. However, this result was heavily influenced by its exceptional performance in 2026, as illustrated in Table 2. To put these results into perspective, Table 3 provides a more detailed overview of the portfolios' returns and risk characteristics.

**Table 3: Return and risk characteristics of the equal-weighted portfolios (2024–2026)**

| Portfolio | Ann Return (%) | Positive return days (%) | Best Day (%) | Worst Day (%) | Ann Volatility (%) | Max Drawdown (%) |
|---|---|---|---|---|---|---|
| Top 5 EW Volatility &lt; 75% | 36.27 | 51.53 | 20.85 | -13.19 | 64.46 | -59.87 |
| Top 5 EW 50% &gt; Volatility &lt; 75% | 116.23 | 56.46 | 36.23 | -12.the 32 | 52.39 | -41.26 |
| Top 5 EW 30%  &gt; Volatility &lt; 50% | 52.28 | 55.26 | 14.55 | -9.38 | 36.33 | -29.37 |
| Top 5 EW: Volatility &lt; 30% | 23.78 | 54.06 | 7.66 | -6.73 | 20.56 | -17.41 |
| S&P 500 | 15.57 | 55.26 | 9.52 | -5.97 | 15.92 | -18.9 |

| Portfolio | Sharpe Ratio | Sortino Ratio | Calm Ratio | Beta | Alpha CAPM (%) | Alpha (P-value) |
|---|---|---|---|---|---|---|
| Top 5 EW Volatility &lt; 75% | 0.5 | 0.75 | 0.61 | 2.68 | 16.16 | 0.26 |
| Top 5 EW 50% &gt; Volatility &lt; 75% | 2.14 | 3.46 | 2.82 | 2.1 | 61.92 | 0.07 |
| Top 5 EW 30%  &gt; Volatility &lt; 50% | 1.33 | 2 | 1.78 | 1.47 | 27.46 | 0.00 |
| Top 5 EW: Volatility &lt; 30% | 0.96 | 1.4 | 1.37 | 0.72 | 10.96 | 0.52 |
| S&P 500 | 0.72 | 1.04 | 0.82 | 1 | - | - |

*Statistics are calculated using daily returns over the period 2024–2026.*

There are a few important things to keep in mind when interpreting these figures. Each portfolio consists of just five stocks, without any additional restrictions on sector or other investment exposures. This means that the portfolios are considerably less diversified than a typical investment portfolio, which would generally hold many more positions. Therefore, the riskiness is automatically higher compared to a typical investment portfolio.

Looking at the results, the portfolios in the 50%–75% and 30%–50% volatility categories stand out. They delivered the strongest returns and also achieved the highest risk-adjusted performance, as measured by the Sharpe and Sortino ratios. Interestingly, these are also the only two portfolios for which Jensen's alpha is statistically significant. In other words, their outperformance cannot easily be explained by their exposure to general market movements alone. Nevertheless, given the small number of stocks in each portfolio, these results should be interpreted with caution.

The highest-volatility portfolio, on the other hand, illustrates the downside of selecting the stocks with high expected returns and the most volatile stocks. The equally weighted portfolio of the stocks experienced the largest fluctuations and the deepest drawdowns, without delivering a return that compensated investors for taking on the additional risk. The lowest-volatility portfolio presents a different picture. Despite its relatively modest expected returns, it achieved an annualized return of 23.78%, comfortably exceeding the S&P 500's 15.57%. Its market beta of just 0.72 also indicates that it was considerably less sensitive to overall market movements. As a result, it achieved a better Sharpe ratio than the benchmark, although its positive alpha was not statistically significant. But this might be caused by the low degree of diversification, given that the portfolio consists of only 5 stocks at any given moment

Overall, the results show that the highest-volatility stocks offer plenty of upside, but they also have higher risks and thereby do not necessarily achieve better returns. So,o depending on the risk an investor wants to be exposed to, picks can be made from the different volatility groupings. However,gh it is not advisable, based on past performance, to choose stocks with a past volatility higher than 75%.

## The drivers of the predictions

Now that we have looked at the stock picks and their historical performance, it is interesting to see which variables actually drive the model's predictions. A Random Forest can be somewhat of a black box. It combines hundreds of decision trees, making it difficult to pinpoint exactly why a particular stock receives a certain prediction. However, we can look at the importance assigned to each variable to get a better undaerstanding of what the model considers relevant. Figure 2 shows the 15 most important variables used in the forecasts for 2027. The importance scores are normalized, meaning that the combined importance of all variables adds up to 100%.

<img width="552" height="425" alt="image" src="https://github.com/user-attachments/assets/f01a5c5f-6866-40fe-aa45-5f6563814fa8" />

*Figure 2: Importance and correlation coefficient with the predicted return of the 15 most influential variables and their correlation coefficient with the predicted returns in the Random Forest model used to predict stock returns for 2027.*

Macroeconomic and technical indicators dominate the list. This is not particularly surprising. Macroeconomic developments influence the overall market environment, while technical indicators capture how stocks have been behaving. Historical volatility is one of the most influential variables, which is consistent with the model's tendency to assign higher expected returns to more volatile stocks. Price momentum also plays an important role. Stocks with higher 12-month momentum have higher expected returns, although stocks further away from their 52-week highs also tend to receive higher expected returns. But also fundamental variables contribute to the predictions, particularly those related to valuation and profitability. EBIT Margin, Free Cash Flow Yield, Dividend Yield, and the Price-to-Earnings ratio are among the most influential metrics. The relationships between the fundamental variables and predicted returns are somewhat contrary to traditional value investing principles. Stocks with higher dividend yields, EBIT margin , and Free Cash Flow yields tend to receive lower expected returns. The P/E ratio, however, shows the opposite relationship: stocks with higher P/E ratios are generally assigned lower expected returns. To see whether these patterns are specific to the 2027 predictions, I also examined variable importance across all the forecasting periods.

<img width="777" height="235" alt="image" src="https://github.com/user-attachments/assets/cade723f-2858-4b10-9a3d-02f0911425ef" />

*Figure 3: Importance of the 15 most influential variables and their correlation coefficient with the predicted returns across the Random Forest models used to predict stock returns for 2024, 2025 and 2026.*

The results show a fairly consistent picture. Macroeconomic and technical indicators remain the most influential variables across the different periods. In particular, indicators related to liquidity, interest rates, overall market valuations, volatility, and momentum repeatedly appear among the most important predictors. Also here, fundamental metrics related to company valuation and profitability complete the list. However, their weight is lower compared to that of those in the predictions for 2027. Looking at the correlation, the directions are similar to those observed for the predictions for 2027.

## Final words

The 2027 stock picks will be monitored throughout the year, and I will report back on how they perform. One thing is certain: I would rather put my money in one or multiple of these stock picks than participate in the tradition of buying a lottery ticket. Both involve uncertainty and the possibility of a disappointing outcome, but at least the stock selection model has historical data and statistical patterns working in its favour.

Of course, that does not guarantee success. The backtesting results clearly demonstrate that the model can get things wrong, sometimes spectacularly. However, it is an gamble with a higher expected return than a lottery ticket And perhaps that is the biggest advantage: not only a better statistical chance of a favourable outcome, but also the opportunity to enjoy the ride throughout the year where a lottery ticket is less long exciting when the final drawings are made in the beginning of the year. These picks provide a year of hope for a good return!

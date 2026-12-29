// Theory Practice Questions: Curated Gold Bank + Multi-Family Procedural Generators
// Guarantees 1,000+ (and virtually unlimited) unique, mathematically verified questions for every chapter

(function (global) {
  'use strict';
  const C = global.MLQuestionCore;
  const { randInt, pick, sampleUnique, fmt, fmtFixed, comb, sigmoid, buildMcq, numericDistractors } = C;

  // =========================================================================
  // 1. CURATED THEORY QUESTIONS (All 17 Chapters)
  // =========================================================================
  const curatedTheory = [
    // --- 1. Machine Learning Basic ---
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "Which of the following describes Arthur Samuel's definition of Machine Learning?",
      options: [
        "Explicitly programming every rule and logic flow in advance.",
        "Giving computers the ability to learn without being explicitly programmed.",
        "Designing complex database search queries using SQL.",
        "Analyzing hardware processors to increase execution speed."
      ],
      correctIndex: 1,
      explanation: "Arthur Samuel (1959) defined machine learning as the field of study that gives computers the ability to learn without being explicitly programmed."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "In Tom Mitchell's formal definition of Machine Learning, what do the letters E, T, and P represent?",
      options: [
        "Entropy, Trees, and Parameters",
        "Experience, Task, and Performance measure",
        "Epochs, Testing, and Prediction",
        "Error, Training, and Precision"
      ],
      correctIndex: 1,
      explanation: "Tom Mitchell defined learning as improving performance measure P at task T through experience E."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "What is the primary cause of 'Data Leakage' in a machine learning pipeline?",
      options: [
        "Using too few training examples to fit a deep model.",
        "Allowing information from the test/validation set to influence training or preprocessing.",
        "Dropping rows that contain missing values in the training set.",
        "Selecting a learning rate that is too small during gradient descent."
      ],
      correctIndex: 1,
      explanation: "Data leakage occurs when information outside the training split (such as test-set mean/variance or future target information) leaks into model training, causing overly optimistic evaluation scores that fail in production."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "What does the 'Irreducible Error' term represent in the bias-variance decomposition?",
      options: [
        "Error caused by choosing a linear model for non-linear data.",
        "Inherent noise in the data-generating process that no model can eliminate.",
        "Error caused by using too many polynomial features.",
        "Error that disappears completely once the training set reaches 10,000 rows."
      ],
      correctIndex: 1,
      explanation: "Total expected test error equals Bias^2 + Variance + Irreducible Error (sigma^2). Irreducible error comes from unobserved factors and measurement noise."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Hard",
      text: "What does the 'No Free Lunch' theorem state for supervised machine learning?",
      options: [
        "Every machine learning model requires paid cloud GPUs to converge.",
        "Averaged across all possible data-generating distributions, no single algorithm universally outperforms all others.",
        "Increasing training data always reduces both bias and irreducible error to zero.",
        "Deep neural networks always dominate tree-based models on tabular data."
      ],
      correctIndex: 1,
      explanation: "The No Free Lunch theorem proves that no single learning algorithm is universally optimal across every problem; performance depends on how well a model's inductive bias matches the true data structure."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Hard",
      text: "Why is a separate Validation set needed in addition to Training and Test sets?",
      options: [
        "To store unlabeled observations for unsupervised clustering.",
        "To tune hyperparameters and compare candidate models without contaminating the final unbiased Test evaluation.",
        "To double the sample size available for computing OLS gradients.",
        "To replace the need for feature scaling."
      ],
      correctIndex: 1,
      explanation: "Repeatedly selecting hyperparameters on the Test set causes overfitting to the Test set. A Validation set (or cross-validation) guides model selection while keeping the Test set untouched for final generalization assessment."
    },

    // --- 2. Linear and Polynomial Regression ---
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "In Ordinary Least Squares (OLS) Linear Regression, what quantity is minimized by the cost function?",
      options: [
        "The sum of absolute residuals.",
        "The sum of squared residuals (RSS).",
        "The product of predictions and actual targets.",
        "The classification cross-entropy error."
      ],
      correctIndex: 1,
      explanation: "OLS minimizes the Residual Sum of Squares (RSS = sum of (y_i - y_hat_i)^2) to find the regression line or hyperplane of best fit."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Easy",
      text: "What happens to ordinary R-squared (R^2) when you add a completely random, irrelevant predictor to a linear regression model?",
      options: [
        "It always decreases sharply.",
        "It never decreases (it stays the same or slightly increases on training data).",
        "It automatically drops to 0.",
        "It becomes negative."
      ],
      correctIndex: 1,
      explanation: "Training R^2 monotonically increases or stays constant whenever any predictor is added because OLS can at worst set the new weight to 0. Adjusted R^2 penalizes unnecessary predictors."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "Which assumption of classical Linear Regression is violated when residual variance grows wider as predicted values increase (a funnel shape)?",
      options: [
        "Linearity of parameters",
        "Homoscedasticity (constant error variance)",
        "Zero multicollinearity",
        "Binary target distribution"
      ],
      correctIndex: 1,
      explanation: "Non-constant residual variance is called heteroscedasticity, violating the homoscedasticity assumption and distorting standard errors and confidence intervals."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Hard",
      text: "What is a major risk of fitting a very high-degree polynomial regression (e.g., degree 15) to a small dataset and predicting outside the training range?",
      options: [
        "High bias and underfitting of the training points.",
        "Severe overfitting and extreme oscillation during extrapolation (Runge's phenomenon).",
        "The model becomes unable to fit any training point.",
        "All slope coefficients automatically shrink to zero."
      ],
      correctIndex: 1,
      explanation: "High-degree polynomials flex wildly to interpolate training noise and diverge dramatically outside the observed feature domain."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Hard",
      text: "How does Adjusted R-squared differ from standard R-squared?",
      options: [
        "Adjusted R-squared ignores sample size completely.",
        "Adjusted R-squared penalizes adding predictors that do not improve the model more than expected by chance.",
        "Adjusted R-squared is always strictly larger than standard R-squared.",
        "Adjusted R-squared can only be computed for classification models."
      ],
      correctIndex: 1,
      explanation: "Adjusted R^2 = 1 - (1 - R^2) * (n - 1) / (n - p - 1), which decreases if an added feature fails to meaningfully reduce RSS relative to the lost degree of freedom."
    },

    // --- 3. Feature Engineering ---
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "Why is Polynomial Regression considered a linear model despite learning non-linear curves?",
      options: [
        "Because the relationships between input features remain strictly linear.",
        "Because it is linear in terms of the coefficients (parameters), not the features.",
        "Because it always produces straight decision boundary lines.",
        "Because it only supports features raised to the power of 1."
      ],
      correctIndex: 1,
      explanation: "Polynomial Regression is linear in its parameters (beta_0, beta_1, ...). Once polynomial features are engineered, the model is solved with standard linear regression."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Easy",
      text: "Why is a log transformation (such as log(1 + x)) frequently applied to right-skewed numeric features like household income?",
      options: [
        "To convert numeric values into nominal text labels.",
        "To compress extreme upper tails, reduce skewness, and stabilize variance.",
        "To guarantee that every value becomes negative.",
        "To eliminate the need for a test set."
      ],
      correctIndex: 1,
      explanation: "Log transformations pull in large extreme values in right-skewed distributions, making relationships more linear and reducing outlier leverage."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "Why are cyclical time features like hour-of-day (0–23) often encoded with sine and cosine pairs instead of raw integers?",
      options: [
        "Because integers cannot be stored in NumPy arrays.",
        "To preserve circular continuity so hour 23 is geometrically close to hour 0.",
        "To ensure every observation has zero variance.",
        "Because decision trees only accept trigonometric inputs."
      ],
      correctIndex: 1,
      explanation: "Raw integers place hour 23 far from hour 0 even though they are 1 hour apart. Mapping theta = 2*pi*h/24 to (sin(theta), cos(theta)) preserves cyclical proximity."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Hard",
      text: "What is the purpose of creating an interaction feature (x_1 * x_2) in a linear model?",
      options: [
        "To make the two features perfectly collinear.",
        "To allow the effect of x_1 on the target y to depend on the value of x_2.",
        "To force both features to share the same mean.",
        "To replace categorical encoding."
      ],
      correctIndex: 1,
      explanation: "An interaction term x_1 * x_2 lets the slope of x_1 vary with x_2, capturing synergistic or antagonistic joint effects that additive linear models cannot express."
    },

    // --- 4. Encoding Categorical Variables ---
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Easy",
      text: "When should you use One-Hot Encoding instead of Ordinal (Label) Encoding for input features?",
      options: [
        "When the categorical values have no intrinsic mathematical order (nominal features).",
        "When the feature has a clear ranked sequence (e.g., Low, Medium, High).",
        "When you want to reduce the number of feature matrix columns.",
        "When the feature is already continuous floating-point data."
      ],
      correctIndex: 0,
      explanation: "One-Hot Encoding converts nominal categories (like Color or City) into binary indicators so the model does not invent a false numeric ordering."
    },
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Medium",
      text: "What is the 'Dummy Variable Trap' in linear and logistic regression with an intercept?",
      options: [
        "Using too few categories when encoding ordinal data.",
        "Including all K one-hot indicator columns alongside an intercept, creating perfect multicollinearity because the indicators sum to 1.",
        "Forgetting to encode continuous numeric columns.",
        "Scaling binary 0/1 columns with MinMaxScaler."
      ],
      correctIndex: 1,
      explanation: "When all K dummy variables are kept with an intercept, D_1 + D_2 + ... + D_K = 1, making the design matrix X rank-deficient and (X^T X) non-invertible in unregularized OLS."
    },
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Hard",
      text: "Why is Target Encoding susceptible to data leakage if computed naively on the full dataset?",
      options: [
        "Because it drops the first category automatically.",
        "Because category encodings use target y values; computing means across the full dataset leaks test target labels into training features.",
        "Because it produces too many binary columns.",
        "Because it converts numerical targets into strings."
      ],
      correctIndex: 1,
      explanation: "Target encoding replaces categories with target statistics. It must be fit exclusively inside training folds (ideally with smoothing and out-of-fold computation) to prevent severe overfitting."
    },

    // --- 5. Feature Scaling ---
    {
      chapter: "Feature Scaling",
      difficulty: "Medium",
      text: "Which of the following algorithms is heavily affected by differences in feature scales?",
      options: [
        "Decision Trees.",
        "Naive Bayes.",
        "K-Nearest Neighbors (KNN).",
        "Random Forests."
      ],
      correctIndex: 2,
      explanation: "KNN relies on distance calculations (such as Euclidean distance). Features with larger numeric ranges dominate the distance metric unless scaled."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Easy",
      text: "Why are Decision Trees and Random Forests invariant to monotonic feature scaling?",
      options: [
        "Because they compute Euclidean distances internally.",
        "Because splits depend only on relative rank ordering (threshold comparisons x_j <= t), not raw magnitudes.",
        "Because they automatically normalize all features to [0, 1].",
        "Because they discard numeric features."
      ],
      correctIndex: 1,
      explanation: "Multiplying or shifting a feature does not change the sorted order of observations, so tree split impurity gains remain identical."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Medium",
      text: "When is RobustScaler preferred over StandardScaler and MinMaxScaler?",
      options: [
        "When the feature has zero variance.",
        "When the dataset contains severe outliers that distort the mean, standard deviation, min, and max.",
        "When all features are binary 0/1 indicators.",
        "When you want every test point strictly bounded inside [0, 1]."
      ],
      correctIndex: 1,
      explanation: "RobustScaler centers using the median and scales using the Interquartile Range (IQR = Q3 - Q1), both of which are resistant to extreme outliers."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Hard",
      text: "How does feature scaling affect Gradient Descent optimization in Linear or Logistic Regression?",
      options: [
        "It changes the global optimum of unregularized OLS.",
        "It reshapes elongated elliptical loss contours into more spherical contours, allowing faster and more stable convergence.",
        "It prevents the need to compute gradients.",
        "It forces the learning rate to equal 1.0."
      ],
      correctIndex: 1,
      explanation: "Unscaled features create ill-conditioned, stretched contour bowls where gradient descent zig-zags slowly. Scaling improves conditioning so gradient steps point more directly toward the minimum."
    },

    // --- 6. L1 and L2 regularization ---
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Hard",
      text: "What is the key theoretical difference between Lasso (L1) and Ridge (L2) regularization?",
      options: [
        "Ridge forces coefficients to be exactly zero, while Lasso shrinks them close to zero.",
        "Lasso forces some coefficients to be exactly zero (performing feature selection), while Ridge shrinks coefficients close to zero without eliminating them.",
        "L1 uses squared weight parameters, whereas L2 uses absolute values.",
        "Ridge is only used for classification, while Lasso is only used for regression."
      ],
      correctIndex: 1,
      explanation: "Lasso (L1) imposes a diamond-shaped constraint whose sharp corners lie on the coordinate axes, driving weak weights to exact zero. Ridge (L2) imposes a smooth circular/spherical constraint that shrinks weights proportionally toward zero."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Medium",
      text: "Why is the intercept term (beta_0) typically excluded from L1 and L2 regularization penalties?",
      options: [
        "Because the intercept is always equal to zero.",
        "Because penalizing the intercept would shrink predictions toward zero and make the model depend on the arbitrary origin of y.",
        "Because L1 norms cannot be computed on scalars.",
        "Because scikit-learn does not compute an intercept for Ridge."
      ],
      correctIndex: 1,
      explanation: "Regularization controls model slope complexity (sensitivity to features). The intercept simply shifts the baseline mean level of y and should not be biased toward 0."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Medium",
      text: "Why must features be standardized BEFORE applying Ridge or Lasso regularization?",
      options: [
        "Because Ridge cannot accept negative values.",
        "Because penalty terms treat all coefficient magnitudes equally; unscaled features with tiny units get huge weights and are unfairly penalized.",
        "Because Lasso requires integer features.",
        "Because standardization eliminates the regularization hyperparameter alpha."
      ],
      correctIndex: 1,
      explanation: "A feature measured in kilometers has a weight 1,000x larger than the same feature in meters. Without scaling, L1/L2 penalties depend arbitrarily on measurement units."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Hard",
      text: "When two predictors are strongly correlated, how do Ridge and Lasso behave differently?",
      options: [
        "Ridge tends to share weight smoothly between correlated features, whereas Lasso often selects one and zeroes out the other.",
        "Lasso splits weight equally between correlated features, whereas Ridge zeroes both out.",
        "Both models crash with a singular matrix error.",
        "Neither model changes weights under correlation."
      ],
      correctIndex: 0,
      explanation: "The strictly convex L2 penalty distributes weight among correlated predictors (grouping effect), while L1 often picks one arbitrarily. ElasticNet blends both penalties."
    },

    // --- 7. Evaluating Classification model ---
    {
      chapter: "Evaluating Classification model",
      difficulty: "Medium",
      text: "Under what scenario should you prioritize Recall over Precision?",
      options: [
        "In a spam email filter where blocking important legitimate emails is very costly.",
        "In medical screening for a life-threatening disease where missing a positive case (false negative) is critical.",
        "In a top-5 luxury product recommender where every recommendation must be relevant.",
        "When you want to maximize True Negatives exclusively."
      ],
      correctIndex: 1,
      explanation: "Recall (TP / (TP + FN)) measures the fraction of actual positives caught. When false negatives carry severe cost (like missed cancer), maximizing Recall is critical."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Easy",
      text: "Why can Accuracy be a misleading metric on an imbalanced dataset (e.g., 99% non-fraud, 1% fraud)?",
      options: [
        "Because Accuracy cannot exceed 50% on imbalanced data.",
        "Because a trivial classifier predicting 'non-fraud' every time achieves 99% accuracy while catching 0% of fraud cases.",
        "Because Accuracy ignores True Negatives.",
        "Because Accuracy requires predicted probabilities instead of class labels."
      ],
      correctIndex: 1,
      explanation: "This is the Accuracy Paradox: high accuracy can hide complete failure on the minority class. Precision, Recall, F1, and PR-AUC are far more informative."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Hard",
      text: "What does a ROC-AUC score of 0.50 indicate for a binary classifier?",
      options: [
        "Perfect separation between positive and negative classes.",
        "Ranking performance no better than random guessing.",
        "Exactly 50% Precision and 100% Recall.",
        "Zero False Positives across all thresholds."
      ],
      correctIndex: 1,
      explanation: "ROC-AUC equals the probability that a randomly chosen positive instance is ranked higher than a randomly chosen negative instance; 0.50 corresponds to random chance."
    },

    // --- 8. Logistic Regression ---
    {
      chapter: "Logistic Regression",
      difficulty: "Medium",
      text: "What is the purpose of the Sigmoid function in binary Logistic Regression?",
      options: [
        "To perform linear dimensionality reduction.",
        "To map any real-valued linear score z into a valid probability in (0, 1).",
        "To scale input features to zero mean and unit variance.",
        "To compute Gini Impurity at decision tree nodes."
      ],
      correctIndex: 1,
      explanation: "sigma(z) = 1 / (1 + e^-z) squashes any linear combination z from (-infinity, +infinity) into (0, 1), representing P(y = 1 | x)."
    },
    {
      chapter: "Logistic Regression",
      difficulty: "Medium",
      text: "Why is Binary Cross-Entropy (Log Loss) used instead of Mean Squared Error (MSE) to train Logistic Regression?",
      options: [
        "MSE is impossible to evaluate on probabilities.",
        "Combined with the sigmoid function, MSE is non-convex (with local minima), whereas Log Loss is strictly convex and matches Maximum Likelihood Estimation.",
        "Log Loss always equals zero on training data.",
        "MSE cannot handle binary 0/1 targets mathematically."
      ],
      correctIndex: 1,
      explanation: "Maximizing the Bernoulli log-likelihood yields Binary Cross-Entropy loss, which is convex in the weights and penalizes confident wrong predictions strongly."
    },
    {
      chapter: "Logistic Regression",
      difficulty: "Hard",
      text: "What shape is the decision boundary of standard Logistic Regression (without polynomial or engineered non-linear features)?",
      options: [
        "A curved quadratic parabola.",
        "A linear hyperplane defined by w^T x + b = 0 (at threshold 0.5).",
        "An axis-aligned step function.",
        "A set of disconnected circular islands."
      ],
      correctIndex: 1,
      explanation: "Since sigma(z) = 0.5 precisely when z = w^T x + b = 0, Logistic Regression is a linear classifier in feature space."
    },

    // --- 9. K -nearest neighbour (KNN) Classifier ---
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Medium",
      text: "How does setting a very small value of K (such as K = 1) affect a KNN classifier?",
      options: [
        "It increases bias and decreases variance, creating very smooth boundaries.",
        "It increases variance and decreases bias, making the model highly sensitive to noise (overfitting).",
        "It has no mathematical impact on decision boundaries.",
        "It converts classification into unsupervised clustering."
      ],
      correctIndex: 1,
      explanation: "With K = 1, every training point forms its own tiny neighborhood, giving 0% training error but jagged, high-variance boundaries that overfit noise."
    },
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Easy",
      text: "Why is KNN called a 'lazy' (instance-based) learning algorithm?",
      options: [
        "Because it runs too slowly to fit linear equations.",
        "Because it stores the training dataset with minimal upfront training work and defers distance computation until prediction time.",
        "Because it ignores half of the training rows.",
        "Because it stops gradient descent after 1 epoch."
      ],
      correctIndex: 1,
      explanation: "KNN builds no explicit parametric formula during training; prediction requires searching for the K closest stored training examples."
    },
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Hard",
      text: "Why does KNN performance often degrade severely in very high-dimensional spaces (Curse of Dimensionality)?",
      options: [
        "Because Euclidean distance becomes negative in high dimensions.",
        "Because points become sparse and distances between nearest and farthest neighbors converge, making 'closeness' less meaningful.",
        "Because K must exceed the number of dimensions.",
        "Because voting cannot occur with more than 10 features."
      ],
      correctIndex: 1,
      explanation: "In high dimensions, volume grows exponentially so data becomes sparse and distance contrast vanishes; dimensionality reduction or feature selection helps."
    },

    // --- 10. Decision Tree Classifier ---
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Easy",
      text: "Which metrics are commonly used to measure node impurity in a Decision Tree Classifier?",
      options: [
        "Ordinary Least Squares (OLS) error.",
        "Gini Impurity and Shannon Entropy.",
        "Euclidean coordinate distance.",
        "Adjusted R-squared."
      ],
      correctIndex: 1,
      explanation: "CART uses Gini Impurity while ID3/C4.5 use Entropy (Information Gain) to select splits that create the purest child nodes."
    },
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Medium",
      text: "What is the key geometric characteristic of decision boundaries produced by standard CART Decision Trees?",
      options: [
        "Smooth diagonal hyperplanes.",
        "Axis-aligned orthogonal (staircase) splits perpendicular to individual feature axes.",
        "Circular radial clusters centered on support vectors.",
        "Sinusoidal probability curves."
      ],
      correctIndex: 1,
      explanation: "Each internal node tests a single feature threshold (x_j <= t), creating rectangular axis-aligned regions."
    },
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Hard",
      text: "Why are unpruned Decision Trees considered high-variance estimators?",
      options: [
        "Because they cannot achieve low training error.",
        "Because small changes in the training sample can alter top splits and cascade into a completely different tree structure.",
        "Because Gini impurity always equals 1.",
        "Because they use L2 regularization by default."
      ],
      correctIndex: 1,
      explanation: "Greedy top-down splitting is sensitive to early split choices; changing a few rows can flip the root split and transform every subtree below it."
    },

    // --- 11. Voting Classifier ---
    {
      chapter: "Voting Classifier",
      difficulty: "Medium",
      text: "What is the difference between 'hard' voting and 'soft' voting in an ensemble Voting Classifier?",
      options: [
        "Hard voting averages predicted probabilities; soft voting uses majority class votes.",
        "Hard voting uses majority class label votes; soft voting averages predicted class probabilities.",
        "Hard voting is for regression; soft voting is for classification.",
        "Soft voting requires deep neural networks, while hard voting does not."
      ],
      correctIndex: 1,
      explanation: "Hard voting takes the mode of predicted labels. Soft voting averages predicted class probabilities across estimators and picks the class with highest average probability."
    },
    {
      chapter: "Voting Classifier",
      difficulty: "Medium",
      text: "When does a Voting Classifier achieve the largest accuracy improvement over its individual base models?",
      options: [
        "When all base models are exact clones making identical errors.",
        "When base models are individually accurate AND diverse (making weakly correlated errors).",
        "When every base model has 10% accuracy.",
        "When only one estimator is included in the ensemble."
      ],
      correctIndex: 1,
      explanation: "Ensemble diversity lets independent mistakes cancel out. Combining distinct model families (e.g., Logistic Regression + Random Forest + SVM) maximizes error cancellation."
    },
    {
      chapter: "Voting Classifier",
      difficulty: "Hard",
      text: "Why does Soft Voting often outperform Hard Voting when base classifiers are well-calibrated?",
      options: [
        "Because soft voting ignores all low-accuracy models automatically.",
        "Because soft voting weights confident predictions more heavily than borderline 51%/49% votes.",
        "Because soft voting does not need any training data.",
        "Because soft voting reduces training time by 90%."
      ],
      correctIndex: 1,
      explanation: "Hard voting throws away confidence information (treating 0.51 and 0.99 identically), whereas soft voting preserves calibrated probability certainty."
    },

    // --- 12. Bootstrap ---
    {
      chapter: "Bootstrap",
      difficulty: "Easy",
      text: "What does the statistical term 'Bootstrapping' refer to?",
      options: [
        "Scaling weights to align with unit coordinates.",
        "Sampling observations randomly WITH replacement from a dataset to construct new resampled datasets of the same size N.",
        "Converting continuous features into ordinal categories.",
        "Deploying model endpoints to web servers."
      ],
      correctIndex: 1,
      explanation: "Efron's bootstrap draws N rows with replacement from the original N-row dataset, allowing empirical estimation of sampling distributions, standard errors, and confidence intervals."
    },
    {
      chapter: "Bootstrap",
      difficulty: "Medium",
      text: "As dataset size N becomes large, approximately what percentage of original observations are left OUT (Out-of-Bag) of any single bootstrap sample of size N?",
      options: [
        "About 50.0%",
        "About 36.8% (1/e)",
        "About 10.0%",
        "Exactly 0%"
      ],
      correctIndex: 1,
      explanation: "The probability a specific observation is never chosen in N draws with replacement is (1 - 1/N)^N, which converges to e^-1 ≈ 0.3679 (36.8%)."
    },
    {
      chapter: "Bootstrap",
      difficulty: "Hard",
      text: "What is the main advantage of non-parametric bootstrap confidence intervals over classical z/t confidence intervals?",
      options: [
        "Bootstrap guarantees zero estimation error even with N = 2.",
        "Bootstrap does not require assuming the underlying population or statistic (like the median or R^2) follows a normal distribution.",
        "Bootstrap eliminates sampling bias from non-representative datasets.",
        "Bootstrap removes outliers automatically."
      ],
      correctIndex: 1,
      explanation: "Bootstrapping estimates the sampling distribution directly from the data, making it ideal for skewed data or complex statistics (medians, ratios, quantiles) without closed-form SE formulas."
    },

    // --- 13. Bagging and Random Forest ---
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Medium",
      text: "How does a Random Forest decorrelate individual trees compared to standard Bagging?",
      options: [
        "By training trees sequentially on the residuals of previous trees.",
        "By selecting a random subset of features at each node split, in addition to bootstrap row sampling.",
        "By applying L1 regularization to linear equations.",
        "By mapping coordinates using RBF kernels."
      ],
      correctIndex: 1,
      explanation: "In standard Bagging, one strong feature dominates the top split of almost every tree, making trees correlated. Random Forest samples a random feature subspace at each split to decorrelate trees and further cut variance."
    },
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Easy",
      text: "Which error component does Bagging primarily reduce when averaging many deep decision trees?",
      options: [
        "Variance (overfitting)",
        "Irreducible noise",
        "High bias from shallow stumps",
        "Label encoding error"
      ],
      correctIndex: 0,
      explanation: "Deep decision trees have low bias and high variance. Averaging many bootstrap-trained trees dramatically reduces variance while keeping bias nearly unchanged."
    },
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Hard",
      text: "What is the Out-of-Bag (OOB) score in a Random Forest?",
      options: [
        "The training accuracy evaluated on duplicated bootstrap rows.",
        "An unbiased validation estimate computed by predicting each observation using only the trees whose bootstrap sample excluded that observation.",
        "The percentage of missing values imputed by the forest.",
        "The maximum depth reached across all trees."
      ],
      correctIndex: 1,
      explanation: "Each sample is OOB for roughly 36.8% of the trees. Aggregating predictions from only those OOB trees yields a built-in validation score similar to cross-validation."
    },

    // --- 14. Support Vector Machine ---
    {
      chapter: "Support Vector Machine",
      difficulty: "Hard",
      text: "What is the 'Kernel Trick' in Support Vector Machines (SVMs)?",
      options: [
        "Modifying the learning rate recursively over training iterations.",
        "Computing inner products in a high-dimensional feature space via a kernel function K(x, x') without explicitly transforming the coordinates.",
        "Splitting decision nodes by calculating Gini impurity.",
        "Running grid search to pick random forests."
      ],
      correctIndex: 1,
      explanation: "The Kernel Trick lets SVMs construct rich non-linear boundaries (e.g., via RBF or Polynomial kernels) at low computational cost by evaluating K(x, x') directly in input space."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Easy",
      text: "Which training observations actually determine the position of the optimal maximum-margin hyperplane in an SVM?",
      options: [
        "Every single point in the dataset equally.",
        "Only the Support Vectors (points lying on or violating the margin boundaries).",
        "Only the single point farthest from the boundary.",
        "The class centroids only."
      ],
      correctIndex: 1,
      explanation: "Removing non-support-vector points that lie safely outside the margin does not change the SVM hyperplane at all."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "In a soft-margin SVM, how does increasing the regularization parameter C to a very large value affect the margin?",
      options: [
        "It widens the margin and tolerates more misclassifications (higher bias).",
        "It penalizes margin violations heavily, producing a narrower margin that fits training points tightly (risking overfitting).",
        "It turns the RBF kernel into a linear kernel.",
        "It removes all support vectors."
      ],
      correctIndex: 1,
      explanation: "Large C imposes a strict penalty on slack variables (margin violations), prioritizing low training error with a narrow margin; small C allows a wider, smoother margin."
    },

    // --- 15. Cross Validation ---
    {
      chapter: "Cross Validation",
      difficulty: "Medium",
      text: "Why is K-Fold Cross-Validation preferred over a single train/test split for model evaluation?",
      options: [
        "Because it takes much less CPU time to train models.",
        "Because it evaluates generalization across K distinct folds, reducing split luck/variance and using every point for both training and validation.",
        "Because it increases the raw number of rows collected.",
        "Because it eliminates the need for labels."
      ],
      correctIndex: 1,
      explanation: "Averaging performance across K folds produces a much lower-variance, more reliable generalization estimate than a single arbitrary split."
    },
    {
      chapter: "Cross Validation",
      difficulty: "Easy",
      text: "Why should Stratified K-Fold be used instead of plain K-Fold for imbalanced classification datasets?",
      options: [
        "To sort rows chronologically by timestamp.",
        "To preserve the same class proportion in every fold so no fold lacks minority-class examples.",
        "To normalize features automatically inside each fold.",
        "To reduce K to 2 folds."
      ],
      correctIndex: 1,
      explanation: "Stratified K-Fold guarantees each fold reflects the overall class ratio, stabilizing precision/recall/AUC estimates across folds."
    },
    {
      chapter: "Cross Validation",
      difficulty: "Hard",
      text: "Why is standard random K-Fold Cross-Validation invalid for forecasting time-series data?",
      options: [
        "Because time-series data cannot be split into 5 parts.",
        "Because random shuffling lets future observations enter the training folds to predict past observations (temporal data leakage).",
        "Because K-Fold only works for classification.",
        "Because time-series models have no hyperparameters."
      ],
      correctIndex: 1,
      explanation: "TimeSeriesSplit uses expanding/rolling forward windows so models always train on past timestamps and validate strictly on future timestamps."
    },

    // --- 16. Unsupervised machine learning ---
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Easy",
      text: "Which of the following tasks is categorized under Unsupervised Machine Learning?",
      options: [
        "Predicting housing prices from square footage.",
        "Grouping customers into behavioral segments without predefined labels (Clustering).",
        "Classifying passenger survival on the Titanic.",
        "Training a Support Vector Classifier on labeled emails."
      ],
      correctIndex: 1,
      explanation: "Unsupervised learning discovers hidden structure (clusters, principal components, anomalies) directly from unlabeled feature matrix X."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "What objective does Principal Component Analysis (PCA) maximize when choosing the first principal component PC1?",
      options: [
        "Classification accuracy on target y.",
        "The variance of the projected data along a unit-length orthogonal direction.",
        "The number of non-zero feature weights.",
        "Within-cluster sum of squares."
      ],
      correctIndex: 1,
      explanation: "PCA finds orthogonal eigenvectors of the covariance (or correlation) matrix ordered by descending eigenvalues, maximizing retained variance."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Hard",
      text: "What key advantage does DBSCAN have over K-Means clustering?",
      options: [
        "DBSCAN always runs faster on 100-million-row datasets.",
        "DBSCAN can discover arbitrary non-spherical cluster shapes, does not require pre-specifying K, and explicitly flags outlier noise points.",
        "DBSCAN requires no hyperparameters at all.",
        "DBSCAN uses target labels to supervise cluster assignment."
      ],
      correctIndex: 1,
      explanation: "DBSCAN groups dense neighborhoods (eps, min_samples), naturally finding curved/crescent shapes and labeling sparse points as noise (-1)."
    },

    // --- 17. K mean Clustering ---
    {
      chapter: "K mean Clustering",
      difficulty: "Medium",
      text: "What does the 'Elbow Method' accomplish in K-Means clustering?",
      options: [
        "Finding the optimal gradient descent learning rate.",
        "Helping choose an appropriate number of clusters K by plotting inertia (WCSS) against K and locating the bend where marginal improvement flattens.",
        "Computing classification accuracy of cluster labels.",
        "Selecting which features to drop before scaling."
      ],
      correctIndex: 1,
      explanation: "WCSS decreases monotonically as K grows. The 'elbow' marks the point of diminishing returns where adding more clusters yields smaller inertia drops."
    },
    {
      chapter: "K mean Clustering",
      difficulty: "Easy",
      text: "What are the two repeating steps inside Lloyd's K-Means algorithm after initializing K centroids?",
      options: [
        "Feature scaling and cross-validation.",
        "Assigning each point to its nearest centroid, then recomputing each centroid as the mean of its assigned points.",
        "Splitting nodes by Gini impurity and pruning leaves.",
        "Computing sigmoid probabilities and updating weights via backprop."
      ],
      correctIndex: 1,
      explanation: "K-Means alternates between the Assignment Step (nearest centroid) and the Update Step (cluster mean) until centroids stabilize."
    },
    {
      chapter: "K mean Clustering",
      difficulty: "Hard",
      text: "How does K-Means++ improve over random uniform centroid initialization?",
      options: [
        "It guarantees the global optimum on the first iteration.",
        "It spreads initial centroids far apart by sampling subsequent centroids with probability proportional to squared distance D(x)^2 from existing centroids.",
        "It eliminates the need to choose K.",
        "It replaces Euclidean distance with Cosine similarity."
      ],
      correctIndex: 1,
      explanation: "K-Means++ avoids poor local minima caused by clumped random starting centroids, accelerating convergence and improving final WCSS."
    }
  ];

  // =========================================================================
  // 2. PROCEDURAL GENERATORS (4–5 Distinct Mathematical/Scenario Families per Chapter)
  // =========================================================================

  // ---------- CH 1: Machine Learning Basic ----------
  const genMLBasic = [
    // Family 1: Train/Val/Test split counts (Easy)
    (rng, chapter) => {
      const total = randInt(rng, 2, 120) * 100;
      const splits = [
        { tr: 80, te: 20, va: 0 },
        { tr: 75, te: 25, va: 0 },
        { tr: 70, te: 30, va: 0 },
        { tr: 70, va: 15, te: 15 },
        { tr: 60, va: 20, te: 20 },
        { tr: 80, va: 10, te: 10 }
      ];
      const sp = pick(rng, splits);
      const askPart = sp.va > 0 ? pick(rng, ['training', 'validation', 'test']) : pick(rng, ['training', 'test']);
      const pct = askPart === 'training' ? sp.tr : askPart === 'validation' ? sp.va : sp.te;
      const ans = Math.round((total * pct) / 100);
      const splitLabel = sp.va > 0 ? `${sp.tr}% / ${sp.va}% / ${sp.te}% (train / validation / test)` : `${sp.tr}% / ${sp.te}% (train / test)`;
      const dist = numericDistractors(rng, ans, [
        Math.round((total * (100 - pct)) / 100),
        Math.round(ans / 2),
        Math.round(ans * 1.25),
        total - ans + 100
      ], v => `${Math.round(v).toLocaleString()} rows`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A dataset contains ${total.toLocaleString()} observations and is partitioned using a ${splitLabel} split. How many rows belong to the ${askPart} set?`,
        correct: `${ans.toLocaleString()} rows`,
        distractors: dist,
        explanation: `Multiply total rows by the ${askPart} proportion: ${total.toLocaleString()} × ${pct / 100} = ${ans.toLocaleString()} rows.`
      });
    },
    // Family 2: Bias-Variance Diagnosis from Train vs Validation Error (Medium)
    (rng, chapter) => {
      const scenario = pick(rng, ['overfit', 'underfit', 'goodfit']);
      let trErr, valErr, correct, exp;
      if (scenario === 'overfit') {
        trErr = randInt(rng, 1, 6);
        valErr = trErr + randInt(rng, 15, 35);
        correct = "High Variance (Overfitting) — the model memorized training noise and fails to generalize.";
        exp = `A very low training error (${trErr}%) paired with a large generalization gap to validation error (${valErr}%, gap = ${valErr - trErr}%) is the classic signature of high variance / overfitting.`;
      } else if (scenario === 'underfit') {
        trErr = randInt(rng, 22, 42);
        valErr = trErr + randInt(rng, 1, 5);
        correct = "High Bias (Underfitting) — the model is too simple to capture the underlying pattern.";
        exp = `Both training error (${trErr}%) and validation error (${valErr}%) are high with a tiny gap, indicating the model lacks capacity (high bias / underfitting).`;
      } else {
        trErr = randInt(rng, 2, 7);
        valErr = trErr + randInt(rng, 1, 3);
        correct = "Well-generalized (Low Bias, Low Variance) — strong performance on both splits.";
        exp = `Both training error (${trErr}%) and validation error (${valErr}%) are low and close together, indicating healthy bias-variance balance.`;
      }
      const models = ["polynomial regression", "decision tree", "KNN", "neural network", "SVM", "random forest"];
      const domains = ["customer churn", "house price", "medical diagnosis", "credit default", "student retention", "equipment failure"];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A ${pick(rng, models)} model trained for ${pick(rng, domains)} achieves ${trErr}% training error and ${valErr}% validation error (assuming ~1% Bayes error). Which diagnosis best describes this model?`,
        correct,
        distractors: [
          "High Variance (Overfitting) — the model memorized training noise and fails to generalize.",
          "High Bias (Underfitting) — the model is too simple to capture the underlying pattern.",
          "Well-generalized (Low Bias, Low Variance) — strong performance on both splits.",
          "Zero Irreducible Error — the dataset has no noise and needs no validation set."
        ].filter(x => x !== correct),
        explanation: exp
      });
    },
    // Family 3: Bias-Variance-Noise Error Decomposition (Hard)
    (rng, chapter) => {
      const bias = randInt(rng, 1, 20) / 2; // 0.5 to 10.0
      const variance = randInt(rng, 2, 40) / 2; // 1.0 to 20.0
      const noise = randInt(rng, 1, 20) / 2; // 0.5 to 10.0
      const biasSq = bias * bias;
      const total = biasSq + variance + noise;
      const askTotal = rng() < 0.65;
      if (askTotal) {
        const dist = numericDistractors(rng, total, [
          bias + variance + noise,
          biasSq + variance,
          biasSq + variance * variance + noise,
          total + bias
        ], v => fmt(v, 2), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `In the expected test MSE decomposition, a regression estimator has Bias = ${fmt(bias, 2)}, Variance = ${fmt(variance, 2)}, and Irreducible Error (σ²) = ${fmt(noise, 2)}. What is the total expected test MSE?`,
          correct: fmt(total, 2),
          distractors: dist,
          explanation: `Expected Test MSE = Bias² + Variance + σ² = (${fmt(bias, 2)})² + ${fmt(variance, 2)} + ${fmt(noise, 2)} = ${fmt(biasSq, 2)} + ${fmt(variance, 2)} + ${fmt(noise, 2)} = ${fmt(total, 2)}.`
        });
      } else {
        const dist = numericDistractors(rng, variance, [
          total - bias - noise,
          total - biasSq,
          total + biasSq - noise,
          Math.abs(biasSq - noise)
        ], v => fmt(v, 2), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `An estimator achieves total expected test MSE = ${fmt(total, 2)}, with Bias = ${fmt(bias, 2)} and Irreducible Error (σ²) = ${fmt(noise, 2)}. What is the estimator's Variance?`,
          correct: fmt(variance, 2),
          distractors: dist,
          explanation: `Rearranging MSE = Bias² + Variance + σ² gives Variance = ${fmt(total, 2)} - (${fmt(bias, 2)})² - ${fmt(noise, 2)} = ${fmt(variance, 2)}.`
        });
      }
    },
    // Family 4: Problem Type Identification (Easy)
    (rng, chapter) => {
      const scenarios = [
        { desc: "predicting exact monthly electricity bill in dollars", target: "continuous numeric dollar amount", ans: "Supervised Regression" },
        { desc: "forecasting a house's selling price", target: "continuous dollar price", ans: "Supervised Regression" },
        { desc: "estimating delivery wait time in minutes", target: "continuous duration", ans: "Supervised Regression" },
        { desc: "predicting annual crop yield in tons per acre", target: "continuous tonnage", ans: "Supervised Regression" },
        { desc: "detecting whether a credit-card transaction is fraudulent or legitimate", target: "binary label (0 or 1)", ans: "Supervised Binary Classification" },
        { desc: "predicting whether a student passes or fails a certification exam", target: "binary outcome (Pass/Fail)", ans: "Supervised Binary Classification" },
        { desc: "filtering incoming emails as Spam or Not Spam", target: "binary class label", ans: "Supervised Binary Classification" },
        { desc: "classifying handwritten digits into 0 through 9", target: "10 discrete digit classes", ans: "Supervised Multiclass Classification" },
        { desc: "identifying flower species among Setosa, Versicolor, and Virginica", target: "3 species categories", ans: "Supervised Multiclass Classification" },
        { desc: "categorizing news articles into Sports, Tech, Politics, or Finance", target: "4 topic classes", ans: "Supervised Multiclass Classification" },
        { desc: "segmenting unlabeled shoppers into purchasing personas", target: "no target labels provided", ans: "Unsupervised Clustering" },
        { desc: "grouping unlabeled gene-expression profiles by similarity", target: "no predefined target labels", ans: "Unsupervised Clustering" },
        { desc: "compressing 50 correlated sensor readings into 3 orthogonal axes", target: "no target labels; variance preservation", ans: "Unsupervised Dimensionality Reduction" }
      ];
      const item = pick(rng, scenarios);
      const nRows = randInt(rng, 5, 95) * 100;
      const nFeat = randInt(rng, 4, 30);
      const allCats = [
        "Supervised Regression",
        "Supervised Binary Classification",
        "Supervised Multiclass Classification",
        "Unsupervised Clustering",
        "Unsupervised Dimensionality Reduction"
      ];
      const dist = sampleUnique(rng, allCats.filter(c => c !== item.ans), 3);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `You have ${nRows.toLocaleString()} records with ${nFeat} features for ${item.desc} (${item.target}). Which ML learning paradigm fits this task?`,
        correct: item.ans,
        distractors: dist,
        explanation: `Because the task involves ${item.target} (${item.desc}), it is best formulated as ${item.ans}.`
      });
    },
    // Family 5: Feature Matrix & Target Vector Shape (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 8, 90) * 50;
      const cols = randInt(rng, 5, 35);
      const dropCols = randInt(rng, 1, 3);
      const featCols = cols - 1 - dropCols;
      const ans = `X: (${n}, ${featCols}), y: (${n},)`;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A tabular dataset has ${n} rows and ${cols} total columns: 1 target column, ${dropCols} ID/metadata column(s) you drop, and the rest are input features. What are the shapes of feature matrix X and 1D target vector y?`,
        correct: ans,
        distractors: [
          `X: (${n}, ${cols - 1}), y: (${n},)`,
          `X: (${featCols}, ${n}), y: (${n},)`,
          `X: (${n}, ${cols}), y: (${n}, 1)`
        ],
        explanation: `Removing 1 target column and ${dropCols} ID column(s) leaves ${cols} - 1 - ${dropCols} = ${featCols} input features across ${n} rows: X has shape (${n}, ${featCols}) and y has shape (${n},).`
      });
    }
  ];

  // ---------- CH 2: Linear and Polynomial Regression ----------
  const genLinReg = [
    // Family 1: Linear Model Prediction (Easy)
    (rng, chapter) => {
      const contexts = [
        { y: "house price ($k)", x1: "size (100 sq ft)", x2: "bedrooms" },
        { y: "annual salary ($k)", x1: "years of experience", x2: "certifications" },
        { y: "exam score", x1: "study hours", x2: "practice quizzes" },
        { y: "monthly sales ($k)", x1: "ad spend ($k)", x2: "store count" }
      ];
      const ctx = pick(rng, contexts);
      const b0 = randInt(rng, 5, 60);
      const b1 = randInt(rng, 1, 15);
      const b2 = randInt(rng, -5, 12);
      const x1 = randInt(rng, 2, 20);
      const x2 = randInt(rng, 1, 8);
      const yHat = b0 + b1 * x1 + b2 * x2;
      const sign2 = b2 >= 0 ? `+ ${b2}` : `- ${Math.abs(b2)}`;
      const dist = numericDistractors(rng, yHat, [
        b0 + b1 * x1 - b2 * x2,
        b1 * x1 + b2 * x2,
        b0 + b1 * x2 + b2 * x1,
        yHat + b1
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A multiple linear regression model predicts ${ctx.y} as ŷ = ${b0} + ${b1}x₁ ${sign2}x₂, where x₁ is ${ctx.x1} and x₂ is ${ctx.x2}. What is ŷ when x₁ = ${x1} and x₂ = ${x2}?`,
        correct: fmt(yHat, 2),
        distractors: dist,
        explanation: `Substitute x₁ = ${x1} and x₂ = ${x2}: ŷ = ${b0} + ${b1}(${x1}) ${sign2}(${x2}) = ${b0} + ${b1 * x1} ${b2 * x2 >= 0 ? '+' : '-'} ${Math.abs(b2 * x2)} = ${fmt(yHat, 2)}.`
      });
    },
    // Family 2: MSE / RMSE / MAE / RSS from Actual vs Predicted (Medium)
    (rng, chapter) => {
      const errs = [randInt(rng, -6, 6), randInt(rng, -6, 6), randInt(rng, -6, 6), randInt(rng, -6, 6)];
      if (errs.every(e => e === 0)) errs[0] = 3;
      const actual = errs.map(() => randInt(rng, 10, 50));
      const pred = actual.map((y, i) => y - errs[i]);
      const rss = errs.reduce((s, e) => s + e * e, 0);
      const mse = rss / 4;
      const rmse = Math.sqrt(mse);
      const mae = errs.reduce((s, e) => s + Math.abs(e), 0) / 4;
      const metric = pick(rng, ['RSS', 'MSE', 'RMSE', 'MAE']);
      const ansVal = metric === 'RSS' ? rss : metric === 'MSE' ? mse : metric === 'RMSE' ? rmse : mae;
      const dist = numericDistractors(rng, ansVal, [rss, mse, rmse, mae, ansVal * 2, ansVal / 2], v => fmt(v, 2), false);
      const pairs = actual.map((y, i) => `(y=${y}, ŷ=${pred[i]})`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `For 4 test observations ${pairs}, compute the ${metric}.`,
        correct: fmt(ansVal, 2),
        distractors: dist,
        explanation: `Residuals e = y - ŷ are [${errs.join(', ')}]. RSS = ${rss}, MSE = ${rss}/4 = ${fmt(mse, 2)}, RMSE = √${fmt(mse, 2)} = ${fmt(rmse, 2)}, MAE = ${fmt(mae, 2)}. Thus ${metric} = ${fmt(ansVal, 2)}.`
      });
    },
    // Family 3: R-squared computation (Medium)
    (rng, chapter) => {
      const ssTot = randInt(rng, 4, 40) * 25;
      const ratio = randInt(rng, 2, 18) / 20; // 0.10 to 0.90
      const ssRes = Math.round(ssTot * ratio);
      const r2 = 1 - ssRes / ssTot;
      const dist = numericDistractors(rng, r2, [
        ssRes / ssTot,
        1 + ssRes / ssTot,
        r2 - 0.15,
        Math.min(0.99, r2 + 0.12)
      ], v => fmt(v, 3));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A linear regression model yields Residual Sum of Squares SS_res = ${ssRes} and Total Sum of Squares SS_tot = ${ssTot}. What is the coefficient of determination R²?`,
        correct: fmt(r2, 3),
        distractors: dist,
        explanation: `R² = 1 - (SS_res / SS_tot) = 1 - (${ssRes} / ${ssTot}) = 1 - ${fmt(ssRes / ssTot, 3)} = ${fmt(r2, 3)}.`
      });
    },
    // Family 4: Gradient Descent Weight Update (Hard)
    (rng, chapter) => {
      const w = randInt(rng, -10, 20) / 2;
      const lr = pick(rng, [0.01, 0.05, 0.1, 0.2, 0.25]);
      const grad = randInt(rng, -20, 20);
      if (grad === 0) return null;
      const wNew = w - lr * grad;
      const dist = numericDistractors(rng, wNew, [
        w + lr * grad,
        w - grad,
        w - lr * Math.abs(grad),
        wNew + lr
      ], v => fmt(v, 3));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `During Gradient Descent for Linear Regression, the current slope weight is w = ${fmt(w, 2)}, the learning rate is η = ${lr}, and the cost gradient is ∂J/∂w = ${grad}. What is the updated weight w_new after one step?`,
        correct: fmt(wNew, 3),
        distractors: dist,
        explanation: `Gradient descent subtracts the scaled gradient: w_new = w - η(∂J/∂w) = ${fmt(w, 2)} - (${lr})(${grad}) = ${fmt(wNew, 3)}.`
      });
    },
    // Family 5: Adjusted R^2 calculation (Hard)
    (rng, chapter) => {
      const n = randInt(rng, 25, 120);
      const p = randInt(rng, 2, 12);
      const r2 = randInt(rng, 55, 92) / 100;
      const adjR2 = 1 - ((1 - r2) * (n - 1)) / (n - p - 1);
      const dist = numericDistractors(rng, adjR2, [
        r2,
        1 - ((1 - r2) * (n - p - 1)) / (n - 1),
        r2 - p / n,
        adjR2 - 0.06
      ], v => fmt(v, 4));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `An OLS model with p = ${p} predictors fitted on n = ${n} observations achieves R² = ${r2.toFixed(2)}. What is the Adjusted R²?`,
        correct: fmt(adjR2, 4),
        distractors: dist,
        explanation: `Adjusted R² = 1 - (1 - R²)(n - 1)/(n - p - 1) = 1 - (${(1 - r2).toFixed(2)})(${n - 1})/(${n - p - 1}) = ${fmt(adjR2, 4)}.`
      });
    }
  ];

  // ---------- CH 3: Feature Engineering ----------
  const genFeatEng = [
    // Family 1: Polynomial Feature Expansion Count (Medium/Hard)
    (rng, chapter) => {
      const p = randInt(rng, 2, 10);
      const d = pick(rng, [2, 3]);
      const includeBias = rng() < 0.5;
      const total = comb(p + d, d) - (includeBias ? 0 : 1);
      const dist = numericDistractors(rng, total, [
        comb(p + d, d) - (includeBias ? 1 : 0),
        p * d + (includeBias ? 1 : 0),
        Math.pow(p, d),
        p + comb(p, 2)
      ], v => `${Math.round(v)} features`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: d === 3 ? 'Hard' : 'Medium',
        text: `You apply PolynomialFeatures(degree=${d}, include_bias=${includeBias ? 'True' : 'False'}) to a dataset with p = ${p} input features. How many output columns are produced?`,
        correct: `${total} features`,
        distractors: dist,
        explanation: `With degree d = ${d} and p = ${p} features, total monomials including bias is C(p+d, d) = C(${p + d}, ${d}) = ${comb(p + d, d)}. With include_bias=${includeBias ? 'True' : 'False'}, output count = ${total}.`
      });
    },
    // Family 2: IQR Outlier Fence Calculation (Medium)
    (rng, chapter) => {
      const q1 = randInt(rng, 10, 60);
      const iqr = randInt(rng, 4, 30) * 2;
      const q3 = q1 + iqr;
      const askUpper = rng() < 0.5;
      const fence = askUpper ? q3 + 1.5 * iqr : q1 - 1.5 * iqr;
      const dist = numericDistractors(rng, fence, [
        askUpper ? q3 + iqr : q1 - iqr,
        askUpper ? q3 + 2 * iqr : q1 - 2 * iqr,
        askUpper ? q1 + 1.5 * iqr : q3 - 1.5 * iqr,
        iqr
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A numerical feature has Q₁ = ${q1} and Q₃ = ${q3}. Using Tukey's 1.5 × IQR rule, what is the ${askUpper ? 'upper' : 'lower'} outlier fence?`,
        correct: fmt(fence, 2),
        distractors: dist,
        explanation: `IQR = Q₃ - Q₁ = ${q3} - ${q1} = ${iqr}. The ${askUpper ? 'upper' : 'lower'} fence is ${askUpper ? `Q₃ + 1.5(IQR) = ${q3} + ${fmt(1.5 * iqr, 2)}` : `Q₁ - 1.5(IQR) = ${q1} - ${fmt(1.5 * iqr, 2)}`} = ${fmt(fence, 2)}.`
      });
    },
    // Family 3: Mean vs Median Imputation Calculation (Easy)
    (rng, chapter) => {
      const base = randInt(rng, 10, 40);
      const vals = [base, base + randInt(rng, 1, 4), base + randInt(rng, 5, 8), base + randInt(rng, 9, 12), base + randInt(rng, 80, 150)];
      const sorted = vals.slice().sort((a, b) => a - b);
      const median = sorted[2];
      const mean = sorted.reduce((a, b) => a + b, 0) / 5;
      const askMedian = rng() < 0.55;
      const ans = askMedian ? median : mean;
      const dist = numericDistractors(rng, ans, [
        askMedian ? mean : median,
        (sorted[0] + sorted[4]) / 2,
        sorted[1],
        sorted[3]
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A feature column contains the observed values [${vals.join(', ')}] plus one missing (NaN) entry. What value replaces the NaN under ${askMedian ? 'Median' : 'Mean'} imputation?`,
        correct: fmt(ans, 2),
        distractors: dist,
        explanation: askMedian
          ? `Sorted values are [${sorted.join(', ')}]. The middle (3rd) value is the median = ${median}, which resists the outlier ${sorted[4]}.`
          : `The arithmetic mean is (${sorted.join(' + ')}) / 5 = ${fmt(mean, 2)}.`
      });
    },
    // Family 4: Interaction-Only Pair Count (Hard)
    (rng, chapter) => {
      const p = randInt(rng, 3, 18);
      const includeBias = rng() < 0.5;
      const pairs = comb(p, 2);
      const total = p + pairs + (includeBias ? 1 : 0);
      const dist = numericDistractors(rng, total, [
        pairs,
        comb(p + 2, 2) - (includeBias ? 0 : 1),
        p + pairs + (includeBias ? 0 : 1),
        p * 2
      ], v => `${Math.round(v)} columns`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You run PolynomialFeatures(degree=2, interaction_only=True, include_bias=${includeBias ? 'True' : 'False'}) on p = ${p} features. How many columns are in the transformed matrix?`,
        correct: `${total} columns`,
        distractors: dist,
        explanation: `With interaction_only=True (no squared terms x_j²), you keep ${p} original features + C(${p}, 2) = ${pairs} pairwise interactions${includeBias ? ' + 1 bias column' : ''} = ${total} columns.`
      });
    }
  ];

  // ---------- CH 4: Encoding Categorical Variables ----------
  const genEncoding = [
    // Family 1: Total Columns after One-Hot vs Dummy (K-1) Coding (Easy/Medium)
    (rng, chapter) => {
      const numFeat = randInt(rng, 2, 12);
      const k1 = randInt(rng, 3, 10);
      const k2 = randInt(rng, 2, 8);
      const dropFirst = rng() < 0.55;
      const total = dropFirst ? numFeat + (k1 - 1) + (k2 - 1) : numFeat + k1 + k2;
      const dist = numericDistractors(rng, total, [
        dropFirst ? numFeat + k1 + k2 : numFeat + (k1 - 1) + (k2 - 1),
        numFeat + 2,
        (k1 - 1) + (k2 - 1),
        numFeat + k1 + k2 - 1
      ], v => `${Math.round(v)} columns`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: dropFirst ? 'Medium' : 'Easy',
        text: `A DataFrame has ${numFeat} numeric features plus 2 nominal categorical columns having ${k1} and ${k2} unique categories respectively. How many total feature columns remain after ${dropFirst ? "Dummy Coding (drop_first=True)" : "Full One-Hot Encoding (drop_first=False)"}?`,
        correct: `${total} columns`,
        distractors: dist,
        explanation: dropFirst
          ? `Each categorical column produces (K - 1) dummies: ${numFeat} + (${k1} - 1) + (${k2} - 1) = ${total} columns.`
          : `Full One-Hot Encoding creates K columns per categorical feature: ${numFeat} + ${k1} + ${k2} = ${total} columns.`
      });
    },
    // Family 2: Design Matrix Rank with Intercept + K One-Hot Columns (Hard)
    (rng, chapter) => {
      const k = randInt(rng, 3, 25);
      const dropFirst = rng() < 0.5;
      const totalCols = dropFirst ? k : k + 1; // intercept + (k-1) vs intercept + k
      const rank = k;
      const askRank = rng() < 0.6;
      if (askRank) {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `A regression design matrix X contains an intercept column of 1s plus ALL ${k} one-hot indicator columns for a single categorical feature (${k + 1} columns total, N >> ${k}). What is the column rank of X?`,
          correct: `${rank} (rank-deficient by 1 because the ${k} indicators sum to the intercept)`,
          distractors: [
            `${k + 1} (full column rank)`,
            `${k - 1} (rank-deficient by 2)`,
            `1 (all indicator columns are identical)`
          ],
          explanation: `Because D₁ + D₂ + ... + D_${k} = 1 (the intercept column), there is 1 exact linear dependency among the ${k + 1} columns, reducing rank from ${k + 1} to ${k}.`
        });
      } else {
        const refPrice = randInt(rng, 20, 120);
        const delta = randInt(rng, -25, 45);
        if (delta === 0) return null;
        const pred = refPrice + delta;
        const dist = numericDistractors(rng, pred, [delta, refPrice, refPrice - delta, pred + 10], v => fmt(v, 2));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `In a linear model using Dummy Coding with "North" as the dropped reference region, intercept β₀ = ${refPrice} and dummy coefficient β_South = ${delta}. What is the predicted mean outcome for the "South" region (all other features at 0)?`,
          correct: fmt(pred, 2),
          distractors: dist,
          explanation: `The intercept β₀ = ${refPrice} represents the baseline ("North"), and β_South = ${delta} is the offset relative to baseline: ŷ_South = ${refPrice} + (${delta}) = ${fmt(pred, 2)}.`
        });
      }
    },
    // Family 3: Three-Category Dataset Column Count (Medium)
    (rng, chapter) => {
      const m = randInt(rng, 1, 10);
      const k1 = randInt(rng, 3, 7);
      const k2 = randInt(rng, 3, 9);
      const k3 = randInt(rng, 2, 6);
      const ans = m + (k1 - 1) + (k2 - 1) + (k3 - 1);
      const dist = numericDistractors(rng, ans, [
        m + k1 + k2 + k3,
        (k1 - 1) + (k2 - 1) + (k3 - 1),
        m + k1 + k2 + k3 - 1,
        m + 3
      ], v => `${Math.round(v)} features`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `You have ${m} continuous feature(s) and 3 nominal categorical features with ${k1}, ${k2}, and ${k3} distinct levels. After dropping one reference level per category (K - 1 coding) for OLS regression, how many predictor columns are in X?`,
        correct: `${ans} features`,
        distractors: dist,
        explanation: `${m} + (${k1}-1) + (${k2}-1) + (${k3}-1) = ${m} + ${k1 - 1} + ${k2 - 1} + ${k3 - 1} = ${ans} features.`
      });
    },
    // Family 4: Encoding Method Selection by Feature Semantics (Easy)
    (rng, chapter) => {
      const cases = [
        { feat: "Education Level (High School < Bachelor's < Master's < PhD)", ans: "Ordinal Encoding with explicit rank order", why: "Education levels have a clear monotonic order." },
        { feat: "T-Shirt Size (XS < S < M < L < XL)", ans: "Ordinal Encoding with explicit rank order", why: "Sizes have an intrinsic progression." },
        { feat: "Customer Risk Tier (Low < Moderate < High < Critical)", ans: "Ordinal Encoding with explicit rank order", why: "Risk tiers are strictly ordered." },
        { feat: "Payment Method (Cash, Credit Card, Debit, PayPal)", ans: "One-Hot / Dummy Encoding", why: "Payment methods are nominal with no natural numeric order." },
        { feat: "Hospital Department (Cardiology, Oncology, Pediatrics, ER)", ans: "One-Hot / Dummy Encoding", why: "Departments are unordered nominal categories." },
        { feat: "Blood Type (A, B, AB, O)", ans: "One-Hot / Dummy Encoding", why: "Blood types are low-cardinality nominal categories." },
        { feat: "US ZIP Code (30,000+ unique codes) for a tree/linear pipeline", ans: "Target / Frequency / Embedding Encoding (high-cardinality encoding)", why: "One-hot encoding 30,000 ZIP codes causes an extreme curse of dimensionality." },
        { feat: "Product SKU ID (15,000+ unique items)", ans: "Target / Frequency / Embedding Encoding (high-cardinality encoding)", why: "High-cardinality IDs blow up feature dimensionality under one-hot encoding." }
      ];
      const item = pick(rng, cases);
      const allOpts = [
        "Ordinal Encoding with explicit rank order",
        "One-Hot / Dummy Encoding",
        "Target / Frequency / Embedding Encoding (high-cardinality encoding)",
        "Min-Max Normalization directly on raw text strings"
      ];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which encoding strategy is most appropriate for the feature "${item.feat}"?`,
        correct: item.ans,
        distractors: allOpts.filter(o => o !== item.ans),
        explanation: `${item.why} Therefore, ${item.ans} is the right choice.`
      });
    }
  ];

  // ---------- CH 5: Feature Scaling ----------
  const genScaling = [
    // Family 1: Z-Score Standardization (Easy)
    (rng, chapter) => {
      const mean = randInt(rng, 10, 200);
      const std = pick(rng, [2, 4, 5, 8, 10, 12, 15, 20, 25]);
      const z = randInt(rng, -6, 6) / 2; // -3.0 to 3.0 in 0.5 steps
      const x = mean + z * std;
      const dist = numericDistractors(rng, z, [
        -z,
        (x - mean) / (std * std),
        x / std,
        z + 1
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A training feature has mean μ = ${mean} and standard deviation σ = ${std}. What is the standardized Z-score of an observation with value x = ${fmt(x, 2)}?`,
        correct: fmt(z, 2),
        distractors: dist,
        explanation: `Using StandardScaler: z = (x - μ) / σ = (${fmt(x, 2)} - ${mean}) / ${std} = ${fmt(z, 2)}.`
      });
    },
    // Family 2: Min-Max Normalization (Easy/Medium)
    (rng, chapter) => {
      const minV = randInt(rng, 0, 80);
      const span = pick(rng, [10, 20, 25, 40, 50, 80, 100, 200]);
      const maxV = minV + span;
      const step = randInt(rng, 1, 9);
      const x = minV + (span * step) / 10;
      const scaled = (x - minV) / (maxV - minV);
      const dist = numericDistractors(rng, scaled, [
        1 - scaled,
        x / maxV,
        (x - minV) / maxV,
        scaled + 0.2
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A feature ranges from x_min = ${minV} to x_max = ${maxV} in the training set. What is the Min-Max normalized value (to [0, 1]) for x = ${fmt(x, 2)}?`,
        correct: fmt(scaled, 2),
        distractors: dist,
        explanation: `MinMaxScaler computes x' = (x - x_min) / (x_max - x_min) = (${fmt(x, 2)} - ${minV}) / (${maxV} - ${minV}) = ${fmt(scaled, 2)}.`
      });
    },
    // Family 3: RobustScaler Calculation (Medium)
    (rng, chapter) => {
      const q1 = randInt(rng, 10, 50);
      const iqr = pick(rng, [4, 5, 8, 10, 12, 16, 20]);
      const q3 = q1 + iqr;
      const med = q1 + Math.floor(iqr / 2);
      const mult = randInt(rng, -4, 6) / 2;
      const x = med + mult * iqr;
      const ans = (x - med) / iqr;
      const dist = numericDistractors(rng, ans, [
        (x - q1) / iqr,
        (x - med) / q3,
        -ans,
        ans + 0.5
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A feature has Q₁ = ${q1}, Median = ${med}, and Q₃ = ${q3}. What scaled value does RobustScaler produce for x = ${fmt(x, 2)}?`,
        correct: fmt(ans, 2),
        distractors: dist,
        explanation: `IQR = Q₃ - Q₁ = ${iqr}. RobustScaler computes (x - Median) / IQR = (${fmt(x, 2)} - ${med}) / ${iqr} = ${fmt(ans, 2)}.`
      });
    },
    // Family 4: Custom-Range MinMax & Inverse StandardScaler (Hard)
    (rng, chapter) => {
      if (rng() < 0.5) {
        const minV = randInt(rng, 10, 50);
        const span = pick(rng, [20, 40, 50, 100]);
        const maxV = minV + span;
        const frac = pick(rng, [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
        const x = minV + span * frac;
        const a = -1, b = 1;
        const ans = a + frac * (b - a);
        const dist = numericDistractors(rng, ans, [frac, -ans, frac * 2, ans - 0.5], v => fmt(v, 2));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `A feature has training min = ${minV} and max = ${maxV}. If you apply MinMaxScaler(feature_range=(-1, 1)), what does x = ${fmt(x, 2)} map to?`,
          correct: fmt(ans, 2),
          distractors: dist,
          explanation: `First scale to [0, 1]: (${fmt(x, 2)} - ${minV}) / ${span} = ${fmt(frac, 2)}. Then map to [-1, 1]: -1 + ${fmt(frac, 2)} × (1 - (-1)) = ${fmt(ans, 2)}.`
        });
      } else {
        const mean = randInt(rng, 20, 150);
        const std = pick(rng, [4, 5, 8, 10, 12, 15, 20]);
        const z = randInt(rng, -5, 5) / 2;
        const x = mean + z * std;
        const dist = numericDistractors(rng, x, [mean - z * std, z * std, mean + z / std, x + std], v => fmt(v, 2));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `A StandardScaler fitted on training data learned μ = ${mean} and σ = ${std}. If a standardized test observation has z = ${fmt(z, 2)}, what was its original raw value x?`,
          correct: fmt(x, 2),
          distractors: dist,
          explanation: `Invert z = (x - μ) / σ to get x = μ + zσ = ${mean} + (${fmt(z, 2)})(${std}) = ${fmt(x, 2)}.`
        });
      }
    }
  ];

  // ---------- CH 6: L1 and L2 regularization ----------
  const genReg = [
    // Family 1: L1 (Lasso) Penalty Calculation (Easy/Medium)
    (rng, chapter) => {
      const w = [randInt(rng, -8, 8), randInt(rng, -8, 8), randInt(rng, -8, 8)];
      if (w.every(v => v === 0)) w[0] = 3;
      const alpha = pick(rng, [0.1, 0.2, 0.5, 1, 2, 5]);
      const l1 = w.reduce((s, v) => s + Math.abs(v), 0);
      const l2 = w.reduce((s, v) => s + v * v, 0);
      const pen = alpha * l1;
      const dist = numericDistractors(rng, pen, [
        alpha * l2,
        l1,
        alpha * Math.abs(w.reduce((a, b) => a + b, 0)),
        pen * 2
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A linear model has slope weights w = [${w.join(', ')}] (excluding intercept) and L1 regularization strength α = ${alpha}. What is the Lasso penalty term α Σ|w_j|?`,
        correct: fmt(pen, 2),
        distractors: dist,
        explanation: `Σ|w_j| = ${w.map(v => `|${v}|`).join(' + ')} = ${l1}. Multiplying by α = ${alpha} gives ${fmt(pen, 2)}.`
      });
    },
    // Family 2: L2 (Ridge) Total Regularized Cost (Medium)
    (rng, chapter) => {
      const w = [randInt(rng, -6, 6), randInt(rng, -6, 6), randInt(rng, -6, 6)];
      if (w.every(v => v === 0)) w[1] = -4;
      const rss = randInt(rng, 10, 120);
      const alpha = pick(rng, [0.5, 1, 2, 3, 5]);
      const l2 = w.reduce((s, v) => s + v * v, 0);
      const l1 = w.reduce((s, v) => s + Math.abs(v), 0);
      const total = rss + alpha * l2;
      const dist = numericDistractors(rng, total, [
        rss + alpha * l1,
        alpha * l2,
        rss + l2,
        rss - alpha * l2
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `For Ridge Regression with RSS = ${rss}, slope weights w = [${w.join(', ')}], and λ = ${alpha}, what is the total Ridge objective RSS + λ Σ(w_j²)?`,
        correct: fmt(total, 2),
        distractors: dist,
        explanation: `Σ(w_j²) = ${w.map(v => `(${v})²`).join(' + ')} = ${l2}. Total cost = ${rss} + ${alpha} × ${l2} = ${fmt(total, 2)}.`
      });
    },
    // Family 3: ElasticNet Combined Penalty (Hard)
    (rng, chapter) => {
      const w = [randInt(rng, -5, 5), randInt(rng, -5, 5), randInt(rng, -5, 5)];
      if (w.every(v => v === 0)) w[0] = 2;
      const alpha = pick(rng, [1, 2, 4, 5, 10]);
      const rho = pick(rng, [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
      const l1 = w.reduce((s, v) => s + Math.abs(v), 0);
      const l2 = w.reduce((s, v) => s + v * v, 0);
      const pen = alpha * (rho * l1 + 0.5 * (1 - rho) * l2);
      const dist = numericDistractors(rng, pen, [
        alpha * (rho * l1 + (1 - rho) * l2),
        alpha * ((1 - rho) * l1 + 0.5 * rho * l2),
        alpha * l1,
        alpha * l2
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `An ElasticNet model uses penalty α [ρ Σ|w_j| + 0.5(1 - ρ) Σw_j²] with α = ${alpha}, l1_ratio ρ = ${rho}, and weights w = [${w.join(', ')}]. What is the penalty value?`,
        correct: fmt(pen, 2),
        distractors: dist,
        explanation: `L1 sum = ${l1}, L2 sum = ${l2}. Penalty = ${alpha} × [${rho}(${l1}) + 0.5(${fmt(1 - rho, 2)})(${l2})] = ${fmt(pen, 2)}.`
      });
    },
    // Family 4: Hyperparameter Alpha Bias-Variance Impact (Medium)
    (rng, chapter) => {
      const a1 = pick(rng, [0.001, 0.01, 0.1, 1]);
      const a2 = a1 * pick(rng, [100, 1000, 10000]);
      const increase = rng() < 0.5;
      const fromA = increase ? a1 : a2;
      const toA = increase ? a2 : a1;
      const model = pick(rng, ["Ridge", "Lasso", "ElasticNet"]);
      const correct = increase
        ? "Stronger shrinkage toward zero: Bias increases and Variance decreases."
        : "Weaker shrinkage (closer to unregularized OLS): Bias decreases and Variance increases.";
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In a ${model} regression model, you change the regularization parameter α from ${fromA} to ${toA}. How does this typically shift the bias-variance trade-off?`,
        correct,
        distractors: [
          increase
            ? "Weaker shrinkage (closer to unregularized OLS): Bias decreases and Variance increases."
            : "Stronger shrinkage toward zero: Bias increases and Variance decreases.",
          "Both Bias and Variance drop to zero simultaneously.",
          "Regularization strength α has no impact on model coefficients."
        ],
        explanation: `In ${model}, larger α penalizes weight magnitudes more heavily (higher bias, lower variance); smaller α relaxes the penalty toward OLS (lower bias, higher variance).`
      });
    }
  ];

  // ---------- CH 7: Evaluating Classification model ----------
  const genEvalClass = [
    // Family 1: Confusion Matrix Metrics (Accuracy, Precision, Recall, Specificity, FPR) (Easy/Medium)
    (rng, chapter) => {
      const tp = randInt(rng, 10, 90);
      const fp = randInt(rng, 5, 50);
      const fn = randInt(rng, 5, 50);
      const tn = randInt(rng, 20, 120);
      const total = tp + fp + fn + tn;
      const acc = (tp + tn) / total;
      const prec = tp / (tp + fp);
      const rec = tp / (tp + fn);
      const spec = tn / (tn + fp);
      const fpr = fp / (fp + tn);
      const choice = pick(rng, [
        { name: "Accuracy", val: acc, diff: "Easy", formula: `(TP + TN) / Total = (${tp} + ${tn}) / ${total}` },
        { name: "Precision", val: prec, diff: "Medium", formula: `TP / (TP + FP) = ${tp} / (${tp} + ${fp})` },
        { name: "Recall (Sensitivity)", val: rec, diff: "Medium", formula: `TP / (TP + FN) = ${tp} / (${tp} + ${fn})` },
        { name: "Specificity (True Negative Rate)", val: spec, diff: "Hard", formula: `TN / (TN + FP) = ${tn} / (${tn} + ${fp})` },
        { name: "False Positive Rate (FPR)", val: fpr, diff: "Hard", formula: `FP / (FP + TN) = ${fp} / (${fp} + ${tn})` }
      ]);
      const dist = numericDistractors(rng, choice.val * 100, [
        acc * 100, prec * 100, rec * 100, spec * 100, fpr * 100,
        (tp / total) * 100, ((fp + fn) / total) * 100
      ], v => `${fmt(v, 1)}%`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: choice.diff,
        text: `A binary classifier produces the confusion matrix: TP = ${tp}, FP = ${fp}, FN = ${fn}, TN = ${tn}. What is its ${choice.name}?`,
        correct: `${fmt(choice.val * 100, 1)}%`,
        distractors: dist,
        explanation: `${choice.name} = ${choice.formula} = ${fmt(choice.val, 4)} = ${fmt(choice.val * 100, 1)}%.`
      });
    },
    // Family 2: F1-Score from Precision & Recall (Medium)
    (rng, chapter) => {
      const p = randInt(rng, 40, 95) / 100;
      const r = randInt(rng, 30, 95) / 100;
      if (Math.abs(p - r) < 0.08) return null;
      const f1 = (2 * p * r) / (p + r);
      const arith = (p + r) / 2;
      const dist = numericDistractors(rng, f1, [
        arith,
        p * r,
        (p * r) / (p + r),
        Math.min(p, r)
      ], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A classifier achieves Precision = ${p.toFixed(2)} and Recall = ${r.toFixed(2)}. What is its F1-score?`,
        correct: fmt(f1, 3),
        distractors: dist,
        explanation: `F1 is the harmonic mean of Precision and Recall: F1 = 2PR / (P + R) = 2(${p.toFixed(2)})(${r.toFixed(2)}) / (${p.toFixed(2)} + ${r.toFixed(2)}) = ${fmt(f1, 3)}. Note it is strictly less than the arithmetic mean (${fmt(arith, 3)}).`
      });
    },
    // Family 3: Imbalanced Majority Baseline Accuracy Paradox (Easy)
    (rng, chapter) => {
      const total = randInt(rng, 5, 50) * 200;
      const posPct = pick(rng, [1, 2, 3, 4, 5, 8]);
      const posCount = Math.round((total * posPct) / 100);
      const negCount = total - posCount;
      const majAcc = 100 - posPct;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Out of ${total.toLocaleString()} transactions, ${posCount.toLocaleString()} (${posPct}%) are fraud and ${negCount.toLocaleString()} (${majAcc}%) are legitimate. A dummy model always predicts "legitimate". What are its Accuracy and Recall on fraud?`,
        correct: `Accuracy = ${majAcc}%, Fraud Recall = 0%`,
        distractors: [
          `Accuracy = ${majAcc}%, Fraud Recall = ${majAcc}%`,
          `Accuracy = ${posPct}%, Fraud Recall = 100%`,
          `Accuracy = 50%, Fraud Recall = ${posPct}%`
        ],
        explanation: `Predicting every row negative gets ${negCount.toLocaleString()}/${total.toLocaleString()} = ${majAcc}% accuracy, but TP = 0 so Recall = 0 / ${posCount} = 0%.`
      });
    },
    // Family 4: Decision Threshold Movement Effect (Hard)
    (rng, chapter) => {
      const tLow = pick(rng, [0.2, 0.25, 0.3, 0.35]);
      const tHigh = pick(rng, [0.65, 0.7, 0.75, 0.8, 0.85]);
      const raise = rng() < 0.5;
      const fromT = raise ? tLow : tHigh;
      const toT = raise ? tHigh : tLow;
      const correct = raise
        ? "Fewer positive predictions: Recall decreases (more FN), while Precision typically increases (fewer FP)."
        : "More positive predictions: Recall increases (fewer FN), while Precision typically decreases (more FP).";
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You move a probabilistic classifier's decision threshold from ${fromT} to ${toT}. What happens to Precision and Recall in general?`,
        correct,
        distractors: [
          raise
            ? "More positive predictions: Recall increases (fewer FN), while Precision typically decreases (more FP)."
            : "Fewer positive predictions: Recall decreases (more FN), while Precision typically increases (fewer FP).",
          "Both False Positives and False Negatives drop to zero.",
          "ROC-AUC changes dramatically whenever you adjust the threshold."
        ],
        explanation: raise
          ? `Raising the threshold from ${fromT} to ${toT} makes positive predictions stricter, cutting FP (higher Precision) but missing more true positives (lower Recall).`
          : `Lowering the threshold from ${fromT} to ${toT} flags more positives, catching more true positives (higher Recall) at the cost of extra FP (lower Precision).`
      });
    }
  ];

  // ---------- CH 8: Logistic Regression ----------
  const genLogReg = [
    // Family 1: 2-Feature Sigmoid Probability & Classification (Medium)
    (rng, chapter) => {
      const b0 = randInt(rng, -5, 5);
      const b1 = randInt(rng, -4, 4);
      const b2 = randInt(rng, -4, 4);
      if (b1 === 0 && b2 === 0) return null;
      const x1 = randInt(rng, -4, 5);
      const x2 = randInt(rng, -4, 5);
      const z = b0 + b1 * x1 + b2 * x2;
      if (Math.abs(z) > 6) return null;
      const p = sigmoid(z);
      const dist = numericDistractors(rng, p, [
        1 - p,
        sigmoid(-z * 0.5),
        Math.min(0.99, Math.max(0.01, p + 0.18)),
        Math.min(0.99, Math.max(0.01, p - 0.18))
      ], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A logistic regression model has logit z = ${b0} ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}x₁ ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2)}x₂. What is the predicted probability P(y = 1) when x₁ = ${x1} and x₂ = ${x2}?`,
        correct: fmtFixed(p, 3),
        distractors: dist,
        explanation: `Compute z = ${b0} + (${b1})(${x1}) + (${b2})(${x2}) = ${z}. Then σ(${z}) = 1 / (1 + e^-(${z})) = ${fmtFixed(p, 3)}.`
      });
    },
    // Family 2: Probability <-> Odds Conversion (Easy)
    (rng, chapter) => {
      const p = randInt(rng, 10, 90) / 100;
      const odds = p / (1 - p);
      if (rng() < 0.5) {
        const dist = numericDistractors(rng, odds, [
          (1 - p) / p,
          p,
          1 - p,
          odds + 1
        ], v => fmt(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `A Logistic Regression classifier predicts event probability p = ${p.toFixed(2)}. What are the corresponding odds p / (1 - p)?`,
          correct: fmt(odds, 3),
          distractors: dist,
          explanation: `Odds = p / (1 - p) = ${p.toFixed(2)} / ${(1 - p).toFixed(2)} = ${fmt(odds, 3)}.`
        });
      } else {
        const oVal = randInt(rng, 2, 95) / 10;
        const prob = oVal / (1 + oVal);
        const dist = numericDistractors(rng, prob, [
          1 - prob,
          Math.min(0.99, oVal / 10),
          1 / (1 + oVal),
          Math.min(0.99, prob + 0.14)
        ], v => fmt(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `If the predicted odds of an event are ${oVal.toFixed(1)} to 1, what is the predicted probability p?`,
          correct: fmt(prob, 3),
          distractors: dist,
          explanation: `Solve Odds = p / (1 - p) for p: p = Odds / (1 + Odds) = ${oVal.toFixed(1)} / ${(1 + oVal).toFixed(1)} = ${fmt(prob, 3)}.`
        });
      }
    },
    // Family 3: Binary Cross-Entropy (Log Loss) & Odds Ratio (Hard)
    (rng, chapter) => {
      if (rng() < 0.55) {
        const y = pick(rng, [0, 1]);
        const p = randInt(rng, 5, 95) / 100;
        const loss = y === 1 ? -Math.log(p) : -Math.log(1 - p);
        const wrongLoss = y === 1 ? -Math.log(1 - p) : -Math.log(p);
        const dist = numericDistractors(rng, loss, [
          wrongLoss,
          (y - p) * (y - p),
          Math.abs(y - p),
          loss * 2
        ], v => fmtFixed(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `For a single observation with true label y = ${y} and predicted probability p̂ = ${p.toFixed(2)}, what is the Binary Cross-Entropy (natural-log Log Loss)?`,
          correct: fmtFixed(loss, 3),
          distractors: dist,
          explanation: `Log Loss = -[y ln(p̂) + (1 - y) ln(1 - p̂)] = ${y === 1 ? `-ln(${p.toFixed(2)})` : `-ln(${(1 - p).toFixed(2)})`} = ${fmtFixed(loss, 3)}.`
        });
      } else {
        const beta = randInt(rng, -25, 25) / 10;
        if (beta === 0) return null;
        const orVal = Math.exp(beta);
        const dist = numericDistractors(rng, orVal, [
          Math.exp(-beta),
          1 + beta,
          Math.abs(beta),
          orVal * 2
        ], v => fmtFixed(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `In a Logistic Regression model, feature x₁ has slope coefficient β₁ = ${beta.toFixed(1)}. By what multiplicative factor (Odds Ratio e^β₁) do the odds of y = 1 change for a 1-unit increase in x₁?`,
          correct: fmtFixed(orVal, 3),
          distractors: dist,
          explanation: `A 1-unit increase in x₁ adds β₁ = ${beta.toFixed(1)} to log-odds, multiplying the odds by e^(${beta.toFixed(1)}) = ${fmtFixed(orVal, 3)}.`
        });
      }
    },
    // Family 4: Decision Boundary Threshold x* where P(y=1)=0.5 (Easy/Medium)
    (rng, chapter) => {
      const b1 = pick(rng, [1, 2, 3, 4, 5, -1, -2, -3, -4, -5]);
      const xStar = randInt(rng, -25, 35);
      const b0 = -b1 * xStar;
      const dist = numericDistractors(rng, xStar, [
        -xStar,
        b0,
        b0 / Math.abs(b1) + 2,
        xStar + 3
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A univariate Logistic Regression model has logit z = ${b0} ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}x. At what value of x does the 0.50 probability decision boundary occur?`,
        correct: fmt(xStar, 2),
        distractors: dist,
        explanation: `P(y = 1) = 0.5 when z = 0: ${b0} + (${b1})x = 0 ⇒ x = ${-b0} / ${b1} = ${fmt(xStar, 2)}.`
      });
    }
  ];

  // ---------- CH 9: K -nearest neighbour (KNN) Classifier ----------
  const genKNN = [
    // Family 1: Euclidean Distance (Easy)
    (rng, chapter) => {
      const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]];
      const [dx, dy, d] = pick(rng, triples);
      const x1 = randInt(rng, -10, 20);
      const y1 = randInt(rng, -10, 20);
      const sx = rng() < 0.5 ? 1 : -1;
      const sy = rng() < 0.5 ? 1 : -1;
      const x2 = x1 + sx * dx;
      const y2 = y1 + sy * dy;
      const manhattan = dx + dy;
      const dist = numericDistractors(rng, d, [
        manhattan,
        d * d,
        Math.abs(dx - dy),
        d + 2
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `In a 2D KNN feature space, what is the Euclidean (L₂) distance between point A(${x1}, ${y1}) and point B(${x2}, ${y2})?`,
        correct: fmt(d, 2),
        distractors: dist,
        explanation: `d = √[(${x2} - ${x1})² + (${y2} - ${y1})²] = √[(${sx * dx})² + (${sy * dy})²] = √(${dx * dx} + ${dy * dy}) = √${d * d} = ${d}.`
      });
    },
    // Family 2: Manhattan (L1) & Chebyshev (L_inf) Distance (Medium)
    (rng, chapter) => {
      const x1 = randInt(rng, -12, 15);
      const y1 = randInt(rng, -12, 15);
      const z1 = randInt(rng, -8, 10);
      const x2 = x1 + randInt(rng, -9, 9);
      const y2 = y1 + randInt(rng, -9, 9);
      const z2 = z1 + randInt(rng, -9, 9);
      const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1), dz = Math.abs(z2 - z1);
      if (dx + dy + dz === 0) return null;
      const l1 = dx + dy + dz;
      const linf = Math.max(dx, dy, dz);
      const l2 = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const askL1 = rng() < 0.7;
      const ans = askL1 ? l1 : linf;
      const dist = numericDistractors(rng, ans, [
        askL1 ? linf : l1,
        l2,
        dx * dx + dy * dy + dz * dz,
        ans + 3
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Compute the ${askL1 ? 'Manhattan (L₁, Minkowski p=1)' : 'Chebyshev (L∞)'} distance between 3D points P(${x1}, ${y1}, ${z1}) and Q(${x2}, ${y2}, ${z2}).`,
        correct: fmt(ans, 2),
        distractors: dist,
        explanation: askL1
          ? `Manhattan distance = |${x2}-${x1}| + |${y2}-${y1}| + |${z2}-${z1}| = ${dx} + ${dy} + ${dz} = ${l1}.`
          : `Chebyshev distance = max(|${x2}-${x1}|, |${y2}-${y1}|, |${z2}-${z1}|) = max(${dx}, ${dy}, ${dz}) = ${linf}.`
      });
    },
    // Family 3: K-Nearest Neighbor Vote Prediction (Medium)
    (rng, chapter) => {
      const k = pick(rng, [3, 5]);
      const dists = [];
      let cur = randInt(rng, 1, 3);
      for (let i = 0; i < 6; i++) {
        dists.push(cur);
        cur += randInt(rng, 1, 4);
      }
      const labels = dists.map(() => pick(rng, ['Class A', 'Class B']));
      const topK = labels.slice(0, k);
      const cntA = topK.filter(l => l === 'Class A').length;
      const cntB = k - cntA;
      const win = cntA > cntB ? 'Class A' : 'Class B';
      const lose = win === 'Class A' ? 'Class B' : 'Class A';
      const listStr = dists.map((d, i) => `(d=${d}, ${labels[i]})`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A query point has 6 training neighbors sorted by distance: ${listStr}. Using unweighted majority voting with K = ${k}, what class does KNN predict?`,
        correct: `${win} (${Math.max(cntA, cntB)} out of ${k} votes)`,
        distractors: [
          `${lose} (${Math.min(cntA, cntB)} out of ${k} votes)`,
          `Tie — KNN cannot decide with odd K = ${k} in binary classification`,
          `Always ${labels[0]} regardless of K`
        ],
        explanation: `The ${k} nearest neighbors have labels [${topK.join(', ')}]: ${cntA} vote(s) for Class A and ${cntB} vote(s) for Class B. Majority vote selects ${win}.`
      });
    },
    // Family 4: Distance-Weighted KNN vs Uniform KNN (Hard)
    (rng, chapter) => {
      const d1 = pick(rng, [1, 2]);
      const d2 = d1 * pick(rng, [3, 4, 5]);
      const d3 = d2 + pick(rng, [1, 2, 3]);
      const w1 = 1 / d1;
      const w23 = 1 / d2 + 1 / d3;
      const winWeighted = w1 > w23 ? 'Class A' : 'Class B';
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For K = 3, the 3 nearest neighbors of a test point are: Neighbor 1 at d = ${d1} (Class A), Neighbor 2 at d = ${d2} (Class B), and Neighbor 3 at d = ${d3} (Class B). What do Uniform vs Inverse-Distance (1/d) Weighted KNN predict?`,
        correct: `Uniform → Class B; Distance-Weighted → ${winWeighted}`,
        distractors: [
          `Uniform → Class A; Distance-Weighted → ${winWeighted === 'Class A' ? 'Class B' : 'Class A'}`,
          `Uniform → Class B; Distance-Weighted → ${winWeighted === 'Class A' ? 'Class B' : 'Class A'}`,
          `Uniform → Class A; Distance-Weighted → Class A`
        ],
        explanation: `Uniform voting counts 2 votes for Class B vs 1 for Class A (→ Class B). With 1/d weights, Class A gets 1/${d1} = ${fmt(w1, 3)} while Class B gets 1/${d2} + 1/${d3} = ${fmt(w23, 3)}, so Distance-Weighted predicts ${winWeighted}.`
      });
    }
  ];

  // ---------- CH 10: Decision Tree Classifier ----------
  const genTree = [
    // Family 1: Gini Impurity Calculation (Easy/Medium)
    (rng, chapter) => {
      const n1 = randInt(rng, 1, 9) * 10;
      const n2 = 100 - n1;
      const p1 = n1 / 100;
      const p2 = n2 / 100;
      const gini = 1 - (p1 * p1 + p2 * p2);
      const dist = numericDistractors(rng, gini, [
        p1 * p1 + p2 * p2,
        p1 * p2,
        1 - Math.max(p1, p2),
        gini + 0.12
      ], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A binary Decision Tree node contains ${n1} samples of Class 0 and ${n2} samples of Class 1 (100 total). What is the Gini Impurity of this node?`,
        correct: fmt(gini, 3),
        distractors: dist,
        explanation: `Gini = 1 - (p₀² + p₁²) = 1 - (${p1.toFixed(2)}² + ${p2.toFixed(2)}²) = 1 - ${fmt(p1 * p1 + p2 * p2, 4)} = ${fmt(gini, 3)}.`
      });
    },
    // Family 2: Shannon Entropy Calculation (Medium)
    (rng, chapter) => {
      const cases = [
        { counts: [50, 50], h: 1.0, desc: "50 Class 0 and 50 Class 1" },
        { counts: [100, 0], h: 0.0, desc: "100 Class 0 and 0 Class 1" },
        { counts: [75, 25], h: 0.811, desc: "75 Class 0 and 25 Class 1" },
        { counts: [80, 20], h: 0.722, desc: "80 Class 0 and 20 Class 1" },
        { counts: [90, 10], h: 0.469, desc: "90 Class 0 and 10 Class 1" },
        { counts: [60, 40], h: 0.971, desc: "60 Class 0 and 40 Class 1" },
        { counts: [25, 25, 25, 25], h: 2.0, desc: "25 samples in each of 4 balanced classes" }
      ];
      const scale = randInt(rng, 1, 15);
      const c = pick(rng, cases);
      const scaledCounts = c.counts.map(v => v * scale);
      const total = scaledCounts.reduce((a, b) => a + b, 0);
      const gini = 1 - scaledCounts.reduce((s, v) => s + Math.pow(v / total, 2), 0);
      const dist = numericDistractors(rng, c.h, [
        gini,
        1 - c.h,
        c.h / 2,
        c.h + 0.25
      ], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A Decision Tree node holds ${total} samples distributed as [${scaledCounts.join(', ')}] across ${c.counts.length} classes. What is its Shannon Entropy H (in bits, log₂)?`,
        correct: fmt(c.h, 3),
        distractors: dist,
        explanation: `Proportions are [${c.counts.map(v => fmt(v / 100, 2)).join(', ')}]. H = -Σ p_k log₂(p_k) = ${fmt(c.h, 3)} bits.`
      });
    },
    // Family 3: Weighted Split Impurity & Information Gain (Hard)
    (rng, chapter) => {
      const parentI = pick(rng, [0.48, 0.50, 0.42, 0.45, 0.80, 0.92, 1.0]);
      const nL = randInt(rng, 2, 8) * 10;
      const nR = 100 - nL;
      const iL = randInt(rng, 0, Math.floor(parentI * 80)) / 100;
      const iR = randInt(rng, 0, Math.floor(parentI * 80)) / 100;
      const weightedChild = (nL / 100) * iL + (nR / 100) * iR;
      const gain = parentI - weightedChild;
      if (gain <= 0.01) return null;
      const dist = numericDistractors(rng, gain, [
        weightedChild,
        parentI - (iL + iR) / 2,
        parentI - (iL + iR),
        gain + 0.1
      ], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A parent node of 100 samples has impurity ${parentI.toFixed(2)}. A candidate split sends ${nL} samples to the left child (impurity ${iL.toFixed(2)}) and ${nR} samples to the right child (impurity ${iR.toFixed(2)}). What is the Impurity Reduction (Information Gain) of this split?`,
        correct: fmt(gain, 3),
        distractors: dist,
        explanation: `Weighted child impurity = (${nL}/100)(${iL.toFixed(2)}) + (${nR}/100)(${iR.toFixed(2)}) = ${fmt(weightedChild, 3)}. Gain = ${parentI.toFixed(2)} - ${fmt(weightedChild, 3)} = ${fmt(gain, 3)}.`
      });
    },
    // Family 4: Maximum Leaf Nodes at Depth d (Easy)
    (rng, chapter) => {
      const d = randInt(rng, 2, 10);
      const maxLeaves = Math.pow(2, d);
      const dist = numericDistractors(rng, maxLeaves, [
        d * 2,
        Math.pow(2, d - 1),
        Math.pow(2, d + 1),
        d * d
      ], v => `${Math.round(v)} leaves`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A binary Decision Tree is constrained to max_depth = ${d}. What is the maximum possible number of leaf nodes it can contain?`,
        correct: `${maxLeaves} leaves`,
        distractors: dist,
        explanation: `Each level doubles the maximum node count in a binary tree, so a tree of depth d = ${d} has at most 2^${d} = ${maxLeaves} leaves.`
      });
    }
  ];

  // ---------- CH 11: Voting Classifier ----------
  const genVoting = [
    // Family 0: Easy Hard-Voting Majority Class (Easy)
    (rng, chapter) => {
      const pool = ['Logistic Regression', 'KNN', 'Decision Tree', 'Random Forest', 'SVM', 'Naive Bayes', 'Gradient Boosting'];
      const chosen = sampleUnique(rng, pool, 5);
      const classes = ['Approve', 'Reject'];
      const votes = chosen.map(() => pick(rng, classes));
      const c0 = votes.filter(v => v === classes[0]).length;
      const c1 = 5 - c0;
      const win = c0 > c1 ? classes[0] : classes[1];
      const lose = win === classes[0] ? classes[1] : classes[0];
      const voteStr = chosen.map((m, i) => `${m} → ${votes[i]}`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Five base classifiers predict the following labels for a loan applicant: ${voteStr}. Under unweighted Hard Voting, what is the ensemble's final prediction?`,
        correct: `${win} (${Math.max(c0, c1)} of 5 votes)`,
        distractors: [
          `${lose} (${Math.min(c0, c1)} of 5 votes)`,
          `Abstain — requires unanimity (5/5)`,
          `Average of the first two classifiers only`
        ],
        explanation: `Hard Voting chooses the majority class label: ${win} received ${Math.max(c0, c1)} out of 5 votes vs ${Math.min(c0, c1)} for ${lose}.`
      });
    },
    // Family 1: Soft Voting Probability Average (Medium)
    (rng, chapter) => {
      const p1 = randInt(rng, 10, 95) / 100;
      const p2 = randInt(rng, 10, 95) / 100;
      const p3 = randInt(rng, 10, 95) / 100;
      const avg = (p1 + p2 + p3) / 3;
      const cls = avg >= 0.5 ? 'Class 1' : 'Class 0';
      const dist = numericDistractors(rng, avg, [
        1 - avg,
        Math.max(p1, p2, p3),
        (p1 + p2) / 2,
        Math.min(0.99, avg + 0.14)
      ], v => `${fmtFixed(v, 3)} (${v >= 0.5 ? 'Class 1' : 'Class 0'})`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Three equal-weight classifiers predict P(y = 1) = ${p1.toFixed(2)}, ${p2.toFixed(2)}, and ${p3.toFixed(2)} for a sample. Under Soft Voting (threshold 0.50), what are the ensemble probability and predicted class?`,
        correct: `${fmtFixed(avg, 3)} (${cls})`,
        distractors: dist,
        explanation: `Soft voting averages the probabilities: (${p1.toFixed(2)} + ${p2.toFixed(2)} + ${p3.toFixed(2)}) / 3 = ${fmtFixed(avg, 3)}, which maps to ${cls}.`
      });
    },
    // Family 2: Hard vs Soft Voting Disagreement (Hard)
    (rng, chapter) => {
      const low1 = randInt(rng, 51, 58) / 100;
      const low2 = randInt(rng, 51, 58) / 100;
      const strong0 = randInt(rng, 5, 20) / 100;
      const avg = (low1 + low2 + strong0) / 3;
      if (avg >= 0.49) return null;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Three models output P(y = 1) = [${low1.toFixed(2)}, ${low2.toFixed(2)}, ${strong0.toFixed(2)}]. What do Hard Voting vs Soft Voting (threshold 0.50) predict?`,
        correct: `Hard Voting → Class 1; Soft Voting → Class 0 (avg P = ${fmtFixed(avg, 3)})`,
        distractors: [
          `Hard Voting → Class 0; Soft Voting → Class 1 (avg P = ${fmtFixed(1 - avg, 3)})`,
          `Hard Voting → Class 1; Soft Voting → Class 1 (avg P = ${fmtFixed(avg, 3)})`,
          `Hard Voting → Class 0; Soft Voting → Class 0 (avg P = ${fmtFixed(avg, 3)})`
        ],
        explanation: `Hard voting sees 2 votes for Class 1 (${low1.toFixed(2)}, ${low2.toFixed(2)}) vs 1 vote for Class 0 → Class 1. Soft voting averages (${low1.toFixed(2)} + ${low2.toFixed(2)} + ${strong0.toFixed(2)})/3 = ${fmtFixed(avg, 3)} < 0.50 → Class 0.`
      });
    },
    // Family 3: Weighted Soft Voting (Hard)
    (rng, chapter) => {
      const w1 = randInt(rng, 1, 4);
      const w2 = randInt(rng, 1, 4);
      const w3 = randInt(rng, 1, 4);
      const p1 = randInt(rng, 2, 9) / 10;
      const p2 = randInt(rng, 2, 9) / 10;
      const p3 = randInt(rng, 2, 9) / 10;
      const wAvg = (w1 * p1 + w2 * p2 + w3 * p3) / (w1 + w2 + w3);
      const plainAvg = (p1 + p2 + p3) / 3;
      const dist = numericDistractors(rng, wAvg, [
        plainAvg,
        1 - wAvg,
        (w1 * p1 + w2 * p2 + w3 * p3) / 3,
        Math.min(0.99, wAvg + 0.12)
      ], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A weighted Soft Voting Classifier combines 3 models with weights [${w1}, ${w2}, ${w3}] and predicted probabilities P(y=1) = [${p1.toFixed(1)}, ${p2.toFixed(1)}, ${p3.toFixed(1)}]. What is the weighted ensemble probability?`,
        correct: fmtFixed(wAvg, 3),
        distractors: dist,
        explanation: `Weighted probability = (${w1}×${p1.toFixed(1)} + ${w2}×${p2.toFixed(1)} + ${w3}×${p3.toFixed(1)}) / (${w1}+${w2}+${w3}) = ${fmtFixed(wAvg, 3)}.`
      });
    },
    // Family 4: Independent 3-Model Condorcet Accuracy (Easy/Medium)
    (rng, chapter) => {
      const p = pick(rng, [0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
      const ensAcc = p * p * p + 3 * p * p * (1 - p);
      const dist = numericDistractors(rng, ensAcc * 100, [
        p * 100,
        p * p * p * 100,
        (1 - Math.pow(1 - p, 3)) * 100,
        Math.min(99.9, ensAcc * 100 + 6)
      ], v => `${fmt(v, 1)}%`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Suppose 3 completely independent binary classifiers each have accuracy ${Math.round(p * 100)}%. What is the accuracy of their Hard Majority Voting ensemble?`,
        correct: `${fmt(ensAcc * 100, 1)}%`,
        distractors: dist,
        explanation: `Majority vote is correct when all 3 or exactly 2 are right: P = p³ + 3p²(1 - p) = ${fmt(ensAcc, 4)} = ${fmt(ensAcc * 100, 1)}%.`
      });
    }
  ];

  // ---------- CH 12: Bootstrap ----------
  const genBootstrap = [
    // Family 1: Expected OOB and In-Bag Sample Counts (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 100, 9500);
      const askOob = rng() < 0.5;
      const ans = Math.round(n * (askOob ? 0.368 : 0.632));
      const other = n - ans;
      const dist = numericDistractors(rng, ans, [
        other,
        Math.round(n * 0.5),
        Math.round(n * 0.2),
        n
      ], v => `~${Math.round(v).toLocaleString()} rows`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `You draw a standard bootstrap resample of size N = ${n.toLocaleString()} (with replacement) from a dataset of ${n.toLocaleString()} rows. Approximately how many unique original rows are ${askOob ? 'Out-of-Bag (excluded)' : 'included at least once (in-bag)'}?`,
        correct: `~${ans.toLocaleString()} rows`,
        distractors: dist,
        explanation: askOob
          ? `Approximately e⁻¹ ≈ 36.8% of rows are excluded: ${n.toLocaleString()} × 0.368 ≈ ${ans.toLocaleString()} OOB rows.`
          : `Approximately 1 - e⁻¹ ≈ 63.2% of unique rows appear at least once: ${n.toLocaleString()} × 0.632 ≈ ${ans.toLocaleString()} rows.`
      });
    },
    // Family 2: Exact Small-N OOB Probability & Bootstrap Mean from Replicates (Medium)
    (rng, chapter) => {
      if (rng() < 0.3) {
        const n = randInt(rng, 3, 25);
        const probOob = Math.pow(1 - 1 / n, n);
        const probIn = 1 - probOob;
        const askOob = rng() < 0.5;
        const ans = askOob ? probOob : probIn;
        const dist = numericDistractors(rng, ans, [
          askOob ? probIn : probOob,
          1 / n,
          1 - 1 / n,
          0.5
        ], v => fmtFixed(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `For a dataset of size N = ${n}, what is the exact probability that a specific observation is ${askOob ? 'NEVER chosen (OOB)' : 'chosen AT LEAST ONCE'} in a bootstrap sample of size ${n}?`,
          correct: fmtFixed(ans, 3),
          distractors: dist,
          explanation: `Probability never chosen = (1 - 1/${n})^${n} = ${fmtFixed(probOob, 3)}; probability chosen at least once = 1 - ${fmtFixed(probOob, 3)} = ${fmtFixed(probIn, 3)}.`
        });
      } else {
        const base = randInt(rng, 10, 90);
        const reps = [
          base + randInt(rng, -8, 8),
          base + randInt(rng, -8, 8),
          base + randInt(rng, -8, 8),
          base + randInt(rng, -8, 8),
          base + randInt(rng, -8, 8)
        ];
        const mean = reps.reduce((a, b) => a + b, 0) / 5;
        const origEst = base + randInt(rng, -4, 4);
        const bias = mean - origEst;
        const dist = numericDistractors(rng, bias, [
          origEst - mean,
          mean,
          Math.abs(bias) + 1.5,
          bias / 5
        ], v => fmt(v, 2));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `An estimator computed on the original sample equals θ̂ = ${origEst}. Five bootstrap resamples yield estimates θ̂* = [${reps.join(', ')}]. What is the estimated Bootstrap Bias (mean(θ̂*) - θ̂)?`,
          correct: fmt(bias, 2),
          distractors: dist,
          explanation: `Bootstrap mean = (${reps.join(' + ')})/5 = ${fmt(mean, 2)}. Estimated bias = ${fmt(mean, 2)} - ${origEst} = ${fmt(bias, 2)}.`
        });
      }
    },
    // Family 3: Bootstrap Normal-Approx CI & Percentile CI Bounds (Hard)
    (rng, chapter) => {
      if (rng() < 0.4) {
        const b = randInt(rng, 4, 80) * 100;
        const conf = pick(rng, [90, 95, 98, 99]);
        const alpha = 100 - conf;
        const lowPct = alpha / 2;
        const highPct = 100 - lowPct;
        const lowIdx = Math.round((b * lowPct) / 100);
        const highIdx = Math.round((b * highPct) / 100);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `You generate B = ${b.toLocaleString()} bootstrap replicates of a statistic and sort them ascending. Which percentiles form the ${conf}% Percentile Bootstrap Confidence Interval?`,
          correct: `${fmt(lowPct, 1)}th and ${fmt(highPct, 1)}th percentiles (indices ~${lowIdx} and ~${highIdx})`,
          distractors: [
            `${fmt(alpha, 1)}th and ${fmt(100 - alpha, 1)}th percentiles`,
            `0th and ${conf}th percentiles`,
            `${fmt(lowPct / 2, 2)}th and ${fmt(100 - lowPct / 2, 2)}th percentiles`
          ],
          explanation: `A two-sided ${conf}% CI puts α/2 = ${fmt(lowPct, 1)}% in each tail, corresponding to the ${fmt(lowPct, 1)}th and ${fmt(highPct, 1)}th percentiles.`
        });
      } else {
        const theta = randInt(rng, 20, 150);
        const se = randInt(rng, 5, 40) / 10; // 0.5 to 4.0
        const lo = theta - 1.96 * se;
        const hi = theta + 1.96 * se;
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `A sample statistic is θ̂ = ${theta} and 1,000 bootstrap replicates yield bootstrap standard error SE_boot = ${se.toFixed(1)}. What is the approximate 95% Normal-theory Bootstrap Confidence Interval (θ̂ ± 1.96 · SE_boot)?`,
          correct: `[${fmt(lo, 2)}, ${fmt(hi, 2)}]`,
          distractors: [
            `[${fmt(theta - se, 2)}, ${fmt(theta + se, 2)}]`,
            `[${fmt(theta - 2.58 * se, 2)}, ${fmt(theta + 2.58 * se, 2)}]`,
            `[${fmt(theta - 1.96 * se / 10, 2)}, ${fmt(theta + 1.96 * se / 10, 2)}]`
          ],
          explanation: `Margin of error = 1.96 × ${se.toFixed(1)} = ${fmt(1.96 * se, 2)}, yielding [${fmt(lo, 2)}, ${fmt(hi, 2)}].`
        });
      }
    },
    // Family 4: Bootstrap Sample Mean & Standard Deviation Computation (Medium)
    (rng, chapter) => {
      const m = randInt(rng, 10, 80);
      const d1 = randInt(rng, 1, 10);
      const d2 = randInt(rng, 1, 10);
      const arr = [m - d1, m + d1, m - d2, m + d2];
      const variance = (2 * d1 * d1 + 2 * d2 * d2) / 3; // sample variance ddof=1
      const se = Math.sqrt(variance);
      const dist = numericDistractors(rng, se, [
        variance,
        Math.sqrt((2 * d1 * d1 + 2 * d2 * d2) / 4),
        se / 2,
        m
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Four bootstrap resamples produce slope estimates [${arr.join(', ')}] (mean = ${m}). What is the unbiased sample Bootstrap Standard Error √(Σ(θ̂*_b - θ̄*)² / (B - 1))?`,
        correct: fmt(se, 2),
        distractors: dist,
        explanation: `Sum of squared deviations = 2(${d1}²) + 2(${d2}²) = ${2 * d1 * d1 + 2 * d2 * d2}. Dividing by B - 1 = 3 gives variance ${fmt(variance, 2)}, so SE = √${fmt(variance, 2)} = ${fmt(se, 2)}.`
      });
    }
  ];

  // ---------- CH 13: Bagging and Random Forest ----------
  const genRF = [
    // Family 1: Random Forest max_features Subspace Size (Easy)
    (rng, chapter) => {
      const squares = [9, 16, 25, 36, 49, 64, 81, 100, 121, 144];
      const p = pick(rng, squares);
      const task = pick(rng, ['classification', 'bagging']);
      const ans = task === 'classification' ? Math.round(Math.sqrt(p)) : p;
      const dist = numericDistractors(rng, ans, [
        task === 'classification' ? p : Math.round(Math.sqrt(p)),
        Math.max(1, Math.round(p / 3)),
        Math.round(Math.log2(p)),
        Math.round(p / 2)
      ], v => `${Math.round(v)} features`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A dataset has p = ${p} features. Under the standard default rule for ${task === 'classification' ? 'Random Forest Classification (max_features="sqrt")' : 'standard Bagging (max_features=1.0)'}, how many candidate features are evaluated at each node split?`,
        correct: `${ans} features`,
        distractors: dist,
        explanation: task === 'classification'
          ? `Random Forest Classification defaults to √p = √${p} = ${ans} randomly chosen features at every split.`
          : `Standard Bagging considers all p = ${p} features at every split (only rows are bootstrapped).`
      });
    },
    // Family 2: Ensemble Variance Formula (Hard)
    (rng, chapter) => {
      const sigma2 = pick(rng, [10, 20, 40, 50, 100]);
      const rho = pick(rng, [0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
      const b = pick(rng, [5, 10, 20, 50, 100]);
      const ensVar = rho * sigma2 + ((1 - rho) / b) * sigma2;
      const indepVar = sigma2 / b;
      const limitVar = rho * sigma2;
      const dist = numericDistractors(rng, ensVar, [
        indepVar,
        limitVar,
        sigma2,
        rho * sigma2 + sigma2 / b
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `An ensemble averages B = ${b} trees, each with variance σ² = ${sigma2} and pairwise tree correlation ρ = ${rho}. Using Var(avg) = ρσ² + ((1 - ρ)/B)σ², what is the ensemble variance?`,
        correct: fmt(ensVar, 2),
        distractors: dist,
        explanation: `Var = (${rho})(${sigma2}) + ((1 - ${rho})/${b})(${sigma2}) = ${fmt(limitVar, 2)} + ${fmt(((1 - rho) / b) * sigma2, 2)} = ${fmt(ensVar, 2)}.`
      });
    },
    // Family 3: Random Forest Regression Aggregation (Easy/Medium)
    (rng, chapter) => {
      const nTrees = 5;
      const preds = Array.from({ length: nTrees }, () => randInt(rng, 20, 95));
      const mean = preds.reduce((a, b) => a + b, 0) / nTrees;
      const sorted = preds.slice().sort((a, b) => a - b);
      const median = sorted[2];
      const dist = numericDistractors(rng, mean, [
        median,
        Math.max(...preds),
        Math.min(...preds),
        mean + 4
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A Random Forest Regressor with 5 trees outputs individual predictions [${preds.join(', ')}] for a test sample. What is the forest's final prediction?`,
        correct: fmt(mean, 2),
        distractors: dist,
        explanation: `Random Forest Regressors average all tree outputs: (${preds.join(' + ')}) / 5 = ${fmt(mean, 2)}.`
      });
    },
    // Family 4: Correlation Floor as B -> Infinity (Medium)
    (rng, chapter) => {
      const sigma2 = pick(rng, [16, 25, 36, 50, 80, 100]);
      const rho = pick(rng, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6]);
      const floor = rho * sigma2;
      const dist = numericDistractors(rng, floor, [
        0,
        sigma2,
        (1 - rho) * sigma2,
        sigma2 / 2
      ], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `If each tree has variance σ² = ${sigma2} and pairwise correlation ρ = ${rho}, what value does ensemble variance approach as the number of trees B → ∞?`,
        correct: fmt(floor, 2),
        distractors: dist,
        explanation: `As B → ∞, ((1 - ρ)/B)σ² → 0, leaving the irreducible correlation floor ρσ² = (${rho})(${sigma2}) = ${fmt(floor, 2)}. Reducing ρ via random feature subsampling is why Random Forest beats plain Bagging.`
      });
    }
  ];

  // ---------- CH 14: Support Vector Machine ----------
  const genSVM = [
    // Family 1: Geometric Margin Width 2 / ||w|| (Medium)
    (rng, chapter) => {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [0, 4, 4], [2, 0, 2], [0, 5, 5]];
      const [w1, w2, norm] = pick(rng, triples);
      const sx = rng() < 0.5 ? 1 : -1;
      const sy = rng() < 0.5 ? 1 : -1;
      const width = 2 / norm;
      const half = 1 / norm;
      const dist = numericDistractors(rng, width, [
        half,
        norm,
        2 * norm,
        2 / (norm * norm)
      ], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A linear SVM learns weight vector w = (${sx * w1}, ${sy * w2}). What is the total geometric margin width (2 / ||w||) between the +1 and -1 margin hyperplanes?`,
        correct: fmt(width, 3),
        distractors: dist,
        explanation: `||w|| = √((${sx * w1})² + (${sy * w2})²) = ${norm}. Total margin width = 2 / ||w|| = 2 / ${norm} = ${fmt(width, 3)}.`
      });
    },
    // Family 2: Hyperplane Classification & Support Vector Margin Check (Easy/Medium)
    (rng, chapter) => {
      const w1 = randInt(rng, -4, 4);
      const w2 = randInt(rng, -4, 4);
      if (w1 === 0 && w2 === 0) return null;
      const b = randInt(rng, -6, 6);
      const x1 = randInt(rng, -5, 5);
      const x2 = randInt(rng, -5, 5);
      const score = w1 * x1 + w2 * x2 + b;
      if (score === 0) return null;
      const cls = score > 0 ? '+1' : '-1';
      const dist = numericDistractors(rng, score, [
        -score,
        score - b,
        w1 * x2 + w2 * x1 + b,
        score + 2
      ], v => `${fmt(v, 1)} (Class ${v > 0 ? '+1' : '-1'})`);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `An SVM hyperplane is defined by f(x) = ${w1}x₁ ${w2 >= 0 ? '+' : '-'} ${Math.abs(w2)}x₂ ${b >= 0 ? '+' : '-'} ${Math.abs(b)}. What are the decision score f(x) and predicted class for point x = (${x1}, ${x2})?`,
        correct: `${fmt(score, 1)} (Class ${cls})`,
        distractors: dist,
        explanation: `f(${x1}, ${x2}) = (${w1})(${x1}) + (${w2})(${x2}) + (${b}) = ${score}. Because f(x) ${score > 0 ? '> 0' : '< 0'}, the predicted class is ${cls}.`
      });
    },
    // Family 3: RBF Kernel Similarity Calculation (Hard)
    (rng, chapter) => {
      const dx = randInt(rng, 0, 3);
      const dy = randInt(rng, 0, 3);
      const sqDist = dx * dx + dy * dy;
      const gamma = pick(rng, [0.1, 0.25, 0.5, 1.0, 2.0]);
      const kVal = Math.exp(-gamma * sqDist);
      const dist = numericDistractors(rng, kVal, [
        Math.exp(-gamma * Math.sqrt(sqDist)),
        1 - kVal,
        Math.exp(-sqDist),
        Math.min(1, kVal + 0.18)
      ], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For two points separated by squared Euclidean distance ||x - x'||² = ${sqDist} and RBF parameter γ = ${gamma}, what is the RBF kernel similarity K(x, x') = exp(-γ ||x - x'||²)?`,
        correct: fmtFixed(kVal, 3),
        distractors: dist,
        explanation: `K(x, x') = exp(-${gamma} × ${sqDist}) = exp(${fmt(-gamma * sqDist, 2)}) = ${fmtFixed(kVal, 3)}.`
      });
    },
    // Family 4: C and Gamma Hyperparameter Regime Diagnosis (Medium)
    (rng, chapter) => {
      const regimes = [
        {
          prompt: "very large γ (e.g., gamma=100) in an RBF SVM",
          ans: "Extremely tight local similarity radius around support vectors → high variance / overfitting.",
          why: "Large γ causes exp(-γ||x-x'||²) to decay rapidly, forming tight islands around individual training points."
        },
        {
          prompt: "very small γ (e.g., gamma=0.0001) in an RBF SVM",
          ans: "Very wide, smooth similarity radius → near-linear boundary with high bias / underfitting.",
          why: "Tiny γ makes each point influence distant regions broadly, flattening boundary curvature."
        },
        {
          prompt: "very small C (e.g., C=0.001) in a soft-margin SVM",
          ans: "Strong regularization with a wide margin tolerating slack violations → higher bias, lower variance.",
          why: "Small C lightly penalizes margin violations, favoring a wide, simple boundary."
        },
        {
          prompt: "very large C (e.g., C=10000) in a soft-margin SVM",
          ans: "Weak regularization with a strict narrow margin → lower bias, higher variance (risk of overfitting noise).",
          why: "Large C heavily penalizes any slack violation, forcing the boundary to bend tightly around noisy points."
        }
      ];
      const item = pick(rng, regimes);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `What is the primary geometric and bias-variance effect of choosing ${item.prompt}?`,
        correct: item.ans,
        distractors: regimes.filter(r => r.ans !== item.ans).map(r => r.ans),
        explanation: item.why
      });
    }
  ];

  // ---------- CH 15: Cross Validation ----------
  const genCV = [
    // Family 1: K-Fold Split Sizes (Easy)
    (rng, chapter) => {
      const k = pick(rng, [4, 5, 8, 10]);
      const foldSize = randInt(rng, 2, 50) * 10;
      const n = k * foldSize;
      const trainSize = n - foldSize;
      const askTrain = rng() < 0.6;
      const ans = askTrain ? trainSize : foldSize;
      const dist = numericDistractors(rng, ans, [
        askTrain ? foldSize : trainSize,
        n,
        Math.round(n / 2),
        trainSize - foldSize
      ], v => `${Math.round(v).toLocaleString()} samples`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `You run ${k}-Fold Cross-Validation on a dataset of ${n.toLocaleString()} samples. In each iteration, how many samples are used for ${askTrain ? 'training' : 'validation'}?`,
        correct: `${ans.toLocaleString()} samples`,
        distractors: dist,
        explanation: `Each fold holds ${n.toLocaleString()} / ${k} = ${foldSize.toLocaleString()} validation samples and ${k - 1} folds = ${trainSize.toLocaleString()} training samples.`
      });
    },
    // Family 2: GridSearchCV Total Model Fits (Medium/Hard)
    (rng, chapter) => {
      const g1 = randInt(rng, 2, 6);
      const g2 = randInt(rng, 2, 5);
      const g3 = randInt(rng, 1, 3);
      const k = pick(rng, [3, 5, 10]);
      const combos = g1 * g2 * g3;
      const cvFits = combos * k;
      const includeRefit = rng() < 0.5;
      const total = includeRefit ? cvFits + 1 : cvFits;
      const dist = numericDistractors(rng, total, [
        includeRefit ? cvFits : cvFits + 1,
        combos,
        (g1 + g2 + g3) * k,
        cvFits + k
      ], v => `${Math.round(v).toLocaleString()} fits`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: includeRefit ? 'Hard' : 'Medium',
        text: `A GridSearchCV tunes 3 hyperparameters with ${g1}, ${g2}, and ${g3} candidate values respectively using ${k}-fold CV. How many total model fits occur ${includeRefit ? '(including the final refit=True on the full training set)' : '(during the CV search itself, excluding final refit)'}?`,
        correct: `${total.toLocaleString()} fits`,
        distractors: dist,
        explanation: `Total hyperparameter combinations = ${g1} × ${g2} × ${g3} = ${combos}. Across ${k} folds that is ${combos} × ${k} = ${cvFits} CV fits${includeRefit ? ' + 1 final refit = ' + total : ''}.`
      });
    },
    // Family 3: LOOCV Iterations & Training Size (Easy/Medium)
    (rng, chapter) => {
      const n = randInt(rng, 25, 450);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `If you run Leave-One-Out Cross-Validation (LOOCV) on a dataset of N = ${n} observations, how many models are trained and how many rows are in each training fold?`,
        correct: `${n} models trained, each using ${n - 1} training rows`,
        distractors: [
          `${n - 1} models trained, each using ${n} training rows`,
          `10 models trained, each using ${Math.round(n * 0.9)} training rows`,
          `2 models trained, each using ${Math.round(n / 2)} training rows`
        ],
        explanation: `LOOCV sets K = N = ${n}, leaving out 1 row per iteration so ${n} models are trained on ${n - 1} rows each.`
      });
    },
    // Family 4: Choosing the Appropriate CV Splitter (Medium)
    (rng, chapter) => {
      const cases = [
        { desc: "daily stock closing prices from 2018 to 2026", ans: "TimeSeriesSplit (expanding forward windows)", why: "Respects chronological order and prevents future-to-past leakage." },
        { desc: "hourly electricity grid demand forecasting", ans: "TimeSeriesSplit (expanding forward windows)", why: "Temporal dependencies forbid random shuffling across time." },
        { desc: "medical scans where each patient contributes 8–12 separate MRI slices", ans: "GroupKFold (grouped by patient_id)", why: "Keeps all slices of the same patient in either train or validation, preventing identity leakage." },
        { desc: "speech recordings with multiple clips per speaker", ans: "GroupKFold (grouped by speaker_id)", why: "Ensures generalization to unseen speakers rather than memorizing speaker voices." },
        { desc: "fraud detection where only 1.5% of rows are positive", ans: "StratifiedKFold", why: "Preserves the 1.5% positive rate inside every fold." },
        { desc: "hyperparameter tuning PLUS obtaining an unbiased generalization estimate on a small dataset", ans: "Nested Cross-Validation", why: "Separates inner tuning folds from outer evaluation folds to avoid selection bias." }
      ];
      const item = pick(rng, cases);
      const opts = [
        "TimeSeriesSplit (expanding forward windows)",
        "GroupKFold (grouped by patient_id)",
        "GroupKFold (grouped by speaker_id)",
        "StratifiedKFold",
        "Nested Cross-Validation",
        "Single unstratified 50/50 split without shuffling"
      ];
      const dist = sampleUnique(rng, opts.filter(o => o !== item.ans && !(item.ans.startsWith('GroupKFold') && o.startsWith('GroupKFold'))), 3);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which cross-validation strategy is most appropriate for ${item.desc}?`,
        correct: item.ans,
        distractors: dist,
        explanation: `${item.ans}: ${item.why}`
      });
    }
  ];

  // ---------- CH 16: Unsupervised machine learning ----------
  const genUnsup = [
    // Family 1: PCA Cumulative Explained Variance (Easy/Medium)
    (rng, chapter) => {
      const v1 = randInt(rng, 35, 58);
      const v2 = randInt(rng, 18, 30);
      const v3 = randInt(rng, 8, Math.min(18, 95 - v1 - v2));
      const v4 = randInt(rng, 3, Math.min(10, 98 - v1 - v2 - v3));
      const v5 = 100 - v1 - v2 - v3 - v4;
      if (v5 <= 0) return null;
      const arr = [v1, v2, v3, v4, v5].sort((a, b) => b - a);
      const target = pick(rng, [75, 80, 85, 90, 95]);
      let cum = 0, kNeed = 0;
      for (let i = 0; i < arr.length; i++) {
        cum += arr[i];
        if (cum >= target) { kNeed = i + 1; break; }
      }
      const dist = numericDistractors(rng, kNeed, [1, 2, 3, 4, 5], v => `${Math.round(v)} components`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A 5-feature PCA yields explained variance percentages [${arr.map(v => v + '%').join(', ')}]. What is the minimum number of principal components needed to retain at least ${target}% of total variance?`,
        correct: `${kNeed} components`,
        distractors: dist,
        explanation: `Cumulative variance: PC1=${arr[0]}%, PC1-2=${arr[0] + arr[1]}%, PC1-3=${arr[0] + arr[1] + arr[2]}%, PC1-4=${arr[0] + arr[1] + arr[2] + arr[3]}%, PC1-5=100%. Reaching ≥${target}% requires ${kNeed} component(s) (${cum}%).`
      });
    },
    // Family 2: PCA Transformed Matrix Dimensions (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 5, 50) * 100;
      const d = randInt(rng, 15, 80);
      const k = randInt(rng, 2, Math.min(12, d - 3));
      const askComp = rng() < 0.4;
      if (!askComp) {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `A dataset X has shape (${n}, ${d}). After projecting X onto the top k = ${k} principal components via PCA, what is the shape of the transformed matrix Z?`,
          correct: `(${n}, ${k})`,
          distractors: [`(${k}, ${d})`, `(${d}, ${k})`, `(${n}, ${d - k})`] ,
          explanation: `PCA preserves the ${n} observations while reducing dimensionality from ${d} features to ${k} principal components: shape (${n}, ${k}).`
        });
      } else {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `When PCA(n_components=${k}) is fitted on matrix X of shape (${n}, ${d}), what is the shape of the loadings matrix pca.components_?`,
          correct: `(${k}, ${d})`,
          distractors: [`(${n}, ${k})`, `(${n}, ${d})`, `(${k}, ${k})`],
          explanation: `Each of the ${k} principal components is a unit vector across all ${d} original features, so components_ has shape (${k}, ${d}).`
        });
      }
    },
    // Family 3: Silhouette Coefficient Calculation (Hard)
    (rng, chapter) => {
      const a = randInt(rng, 1, 8) / 2; // 0.5 to 4.0
      const b = randInt(rng, 2, 16) / 2; // 1.0 to 8.0
      if (a === b) return null;
      const s = (b - a) / Math.max(a, b);
      const dist = numericDistractors(rng, s, [
        (a - b) / Math.max(a, b),
        (b - a) / (a + b),
        (b - a) / Math.min(a, b),
        s / 2
      ], v => fmtFixed(v, 3));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For a clustered point i, its mean intra-cluster distance is a(i) = ${fmt(a, 1)} and its mean distance to the nearest neighboring cluster is b(i) = ${fmt(b, 1)}. What is its Silhouette score s(i)?`,
        correct: fmtFixed(s, 3),
        distractors: dist,
        explanation: `Silhouette score s(i) = (b - a) / max(a, b) = (${fmt(b, 1)} - ${fmt(a, 1)}) / ${fmt(Math.max(a, b), 1)} = ${fmtFixed(s, 3)}.`
      });
    },
    // Family 4: Unsupervised Method Selection (Medium)
    (rng, chapter) => {
      const tasks = [
        { desc: "finding concentric rings or crescent-shaped clusters with noisy outliers", ans: "DBSCAN" },
        { desc: "producing a visual dendrogram tree of nested cluster merges without fixing K upfront", ans: "Agglomerative Hierarchical Clustering" },
        { desc: "reducing 60 correlated numeric features into 5 uncorrelated orthogonal axes", ans: "Principal Component Analysis (PCA)" },
        { desc: "detecting rare anomalous server traffic spikes in unlabeled logs", ans: "Isolation Forest" },
        { desc: "discovering frequent 'bread -> butter' co-purchase rules in supermarket receipts", ans: "Association Rule Mining (Apriori / FP-Growth)" }
      ];
      const item = pick(rng, tasks);
      const opts = tasks.map(t => t.ans);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which unsupervised algorithm is best suited for ${item.desc}?`,
        correct: item.ans,
        distractors: sampleUnique(rng, opts.filter(o => o !== item.ans), 3),
        explanation: `${item.ans} is specifically designed for ${item.desc}.`
      });
    }
  ];

  // ---------- CH 17: K mean Clustering ----------
  const genKMeans = [
    // Family 1: Centroid Update Mean Calculation (Easy)
    (rng, chapter) => {
      const cx = randInt(rng, -6, 12);
      const cy = randInt(rng, -6, 12);
      const dx1 = randInt(rng, 1, 6);
      const dy1 = randInt(rng, 1, 6);
      const dx2 = randInt(rng, 1, 5);
      const dy2 = randInt(rng, 1, 5);
      const pts = [
        [cx - dx1, cy - dy1],
        [cx + dx1, cy + dy1],
        [cx - dx2, cy + dy2],
        [cx + dx2, cy - dy2]
      ];
      const ptStr = pts.map(p => `(${p[0]}, ${p[1]})`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `In K-Means, four 2D points are assigned to Cluster 1: ${ptStr}. What is the updated centroid μ₁ = (x̄, ȳ)?`,
        correct: `(${cx}, ${cy})`,
        distractors: [
          `(${cx + 1}, ${cy - 1})`,
          `(${cx * 4}, ${cy * 4})`,
          `(${cy}, ${cx === cy ? cy + 2 : cx})`
        ],
        explanation: `Average the coordinates: x̄ = (${pts.map(p => p[0]).join(' + ')})/4 = ${cx}, ȳ = (${pts.map(p => p[1]).join(' + ')})/4 = ${cy}. Updated centroid is (${cx}, ${cy}).`
      });
    },
    // Family 2: Nearest Centroid Assignment (Medium)
    (rng, chapter) => {
      const c1 = [randInt(rng, 0, 5), randInt(rng, 0, 5)];
      const c2 = [randInt(rng, 10, 16), randInt(rng, 0, 5)];
      const c3 = [randInt(rng, 5, 11), randInt(rng, 12, 18)];
      const p = [randInt(rng, 0, 16), randInt(rng, 0, 18)];
      const d1 = Math.pow(p[0] - c1[0], 2) + Math.pow(p[1] - c1[1], 2);
      const d2 = Math.pow(p[0] - c2[0], 2) + Math.pow(p[1] - c2[1], 2);
      const d3 = Math.pow(p[0] - c3[0], 2) + Math.pow(p[1] - c3[1], 2);
      const minD = Math.min(d1, d2, d3);
      if ([d1, d2, d3].filter(v => v === minD).length > 1) return null;
      const win = minD === d1 ? 'Cluster 1' : minD === d2 ? 'Cluster 2' : 'Cluster 3';
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Current K-Means centroids are C₁(${c1[0]}, ${c1[1]}), C₂(${c2[0]}, ${c2[1]}), and C₃(${c3[0]}, ${c3[1]}). To which cluster is point P(${p[0]}, ${p[1]}) assigned?`,
        correct: `${win} (squared distance = ${minD})`,
        distractors: [
          win === 'Cluster 1' ? `Cluster 2 (squared distance = ${d2})` : `Cluster 1 (squared distance = ${d1})`,
          win === 'Cluster 3' ? `Cluster 2 (squared distance = ${d2})` : `Cluster 3 (squared distance = ${d3})`,
          `Unassigned outlier (Cluster -1)`
        ],
        explanation: `Squared Euclidean distances: d²(P,C₁) = ${d1}, d²(P,C₂) = ${d2}, d²(P,C₃) = ${d3}. Minimum is ${minD}, so P is assigned to ${win}.`
      });
    },
    // Family 3: WCSS / Inertia Calculation (Hard)
    (rng, chapter) => {
      const cx = randInt(rng, 2, 12);
      const cy = randInt(rng, 2, 12);
      const dx1 = randInt(rng, 1, 5);
      const dy1 = randInt(rng, 1, 5);
      const dx2 = randInt(rng, 1, 4);
      const dy2 = randInt(rng, 1, 4);
      const pts = [
        [cx - dx1, cy - dy1],
        [cx + dx1, cy + dy1],
        [cx - dx2, cy + dy2],
        [cx + dx2, cy - dy2]
      ];
      const wcss = 2 * (dx1 * dx1 + dy1 * dy1) + 2 * (dx2 * dx2 + dy2 * dy2);
      const sumDist = 2 * Math.sqrt(dx1 * dx1 + dy1 * dy1) + 2 * Math.sqrt(dx2 * dx2 + dy2 * dy2);
      const dist = numericDistractors(rng, wcss, [
        wcss / 4,
        sumDist,
        wcss / 2,
        wcss + 8
      ], v => fmt(v, 2), false);
      const ptStr = pts.map(p => `(${p[0]}, ${p[1]})`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A K-Means cluster has centroid μ = (${cx}, ${cy}) and 4 assigned points: ${ptStr}. What is this cluster's Within-Cluster Sum of Squares (WCSS / inertia)?`,
        correct: fmt(wcss, 2),
        distractors: dist,
        explanation: `WCSS = Σ ||x_i - μ||² = 2(${dx1}² + ${dy1}²) + 2(${dx2}² + ${dy2}²) = ${2 * (dx1 * dx1 + dy1 * dy1)} + ${2 * (dx2 * dx2 + dy2 * dy2)} = ${wcss}.`
      });
    },
    // Family 4: K=1 vs K=N Boundary Behavior (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 50, 900);
      const askN = rng() < 0.5;
      if (askN) {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `You fit K-Means with K = ${n} clusters on a dataset of ${n} distinct observations. What is the resulting total inertia (WCSS)?`,
          correct: `Exactly 0 (each point becomes its own centroid, representing extreme overfitting)`,
          distractors: [
            `Equal to ${n} (1 unit per point)`,
            `Maximized at the total dataset variance`,
            `Undefined because K cannot exceed 10`
          ],
          explanation: `When K = N = ${n}, every observation is placed at its own cluster center with distance 0, driving WCSS to 0 — which is why WCSS alone cannot choose K without the Elbow Method.`
        });
      } else {
        const kSmall = randInt(rng, 2, 5);
        const kBig = kSmall + randInt(rng, 3, 7);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Assuming global optimal convergence on ${n} distinct points, how does K-Means inertia (WCSS) compare between K = ${kSmall} and K = ${kBig}?`,
          correct: `WCSS(K=${kBig}) ≤ WCSS(K=${kSmall}) because adding centroids always reduces or maintains squared distances.`,
          distractors: [
            `WCSS(K=${kBig}) > WCSS(K=${kSmall}) because more clusters add more distance terms.`,
            `WCSS is identical for all values of K.`,
            `WCSS always equals Silhouette Score divided by K.`
          ],
          explanation: `More centroids give points closer centers to assign to, so optimal WCSS monotonically decreases as K grows from ${kSmall} to ${kBig}.`
        });
      }
    }
  ];

  // Register curated & procedural theory banks
  C.registerCurated('theory', curatedTheory);
  C.registerGenerators('theory', "Machine Learning Basic", genMLBasic);
  C.registerGenerators('theory', "Linear and Polynomial Regression", genLinReg);
  C.registerGenerators('theory', "Feature Engineering", genFeatEng);
  C.registerGenerators('theory', "Encoding Categorical Variables", genEncoding);
  C.registerGenerators('theory', "Feature Scaling", genScaling);
  C.registerGenerators('theory', "L1 and L2 regularization", genReg);
  C.registerGenerators('theory', "Evaluating Classification model", genEvalClass);
  C.registerGenerators('theory', "Logistic Regression", genLogReg);
  C.registerGenerators('theory', "K -nearest neighbour (KNN) Classifier", genKNN);
  C.registerGenerators('theory', "Decision Tree Classifier", genTree);
  C.registerGenerators('theory', "Voting Classifier", genVoting);
  C.registerGenerators('theory', "Bootstrap", genBootstrap);
  C.registerGenerators('theory', "Bagging and Random Forest", genRF);
  C.registerGenerators('theory', "Support Vector Machine", genSVM);
  C.registerGenerators('theory', "Cross Validation", genCV);
  C.registerGenerators('theory', "Unsupervised machine learning", genUnsup);
  C.registerGenerators('theory', "K mean Clustering", genKMeans);
})(typeof window !== 'undefined' ? window : globalThis);

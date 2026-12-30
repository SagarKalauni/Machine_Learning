// Theory Practice Questions — 100% Strictly Aligned to Course Lectures, Videos & Course Exams
// Covers ONLY concepts taught in Modules I–IV, Lectures 01–24, Titanic & Titanic Project
// Guarantees 1,000+ unique, verified questions per chapter (17 chapters)

(function (global) {
  'use strict';
  const C = global.MLQuestionCore;
  const { randInt, pick, sampleUnique, fmt, fmtFixed, comb, sigmoid, buildMcq, numericDistractors } = C;

  // =========================================================================
  // 1. CURATED THEORY QUESTIONS (100% Course Lecture Content)
  // =========================================================================
  const curatedTheory = [
    // --- 1. Machine Learning Basic (Modules I-III, Lec-01, Lec-02) ---
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "Which of the following describes Arthur Samuel's (1959) definition of Machine Learning covered in the lecture?",
      options: [
        "Explicitly programming every rule and logic flow in advance.",
        "Giving computers the ability to learn without being explicitly programmed.",
        "Designing complex database search queries using SQL.",
        "Analyzing hardware processors to increase execution speed."
      ],
      correctIndex: 1,
      explanation: "Arthur Samuel (1959) defined Machine Learning as the field of study that gives computers the ability to learn without being explicitly programmed."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "How does Machine Learning differ from Traditional Programming as shown in Machine Learning Basic Lecture 01?",
      options: [
        "Traditional Programming takes Rules + Data to produce Answers; Machine Learning takes Data + Answers to learn Rules (a Model).",
        "Traditional Programming takes Data + Answers to produce Rules; Machine Learning takes Rules + Data to produce Answers.",
        "Machine Learning never uses data to generate predictions.",
        "Traditional Programming only works on labeled CSV datasets."
      ],
      correctIndex: 0,
      explanation: "In Traditional Programming you code explicit rules (Rules + Data → Answers). In Machine Learning the algorithm learns patterns from examples (Data + Answers → Rules/Model)."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "What are the three primary pillars (types) of Machine Learning introduced in the course?",
      options: [
        "Supervised Learning, Unsupervised Learning, and Reinforcement Learning.",
        "Linear Learning, Quadratic Learning, and Cubic Learning.",
        "Jupyter Learning, Anaconda Learning, and Pandas Learning.",
        "Training Learning, Testing Learning, and Plotting Learning."
      ],
      correctIndex: 0,
      explanation: "The course introduces three pillars: Supervised Learning (labeled data), Unsupervised Learning (unlabeled patterns), and Reinforcement Learning (learning by trial and reward, e.g., Chess/Go)."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "In the standard Machine Learning workflow from the Getting Started lecture, what is the proper sequence of stages?",
      options: [
        "Data Collection → Preprocessing → Feature Engineering → Model Selection → Training → Evaluation.",
        "Evaluation → Training → Data Collection → Feature Engineering.",
        "Model Selection → Evaluation → Data Collection → Preprocessing.",
        "Training → Preprocessing → Data Collection → Evaluation."
      ],
      correctIndex: 0,
      explanation: "The standard ML pipeline flows from Data Collection → Preprocessing → Feature Engineering → Model Selection → Training → Evaluation."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "According to Lecture 02 (Bias-Variance Trade-off), what causes High Bias (Underfitting) and how can you fix it?",
      options: [
        "Simplifying assumptions prevent the model from learning training patterns; fix by adding relevant features or increasing model complexity.",
        "Memorizing training noise causes poor test accuracy; fix by simplifying the model.",
        "Using too many training rows causes underfitting; fix by deleting half the dataset.",
        "High bias only happens when train_test_split is not used."
      ],
      correctIndex: 0,
      explanation: "High Bias (Underfitting) occurs when a model is too simple to capture the true relationship. Increasing model complexity or adding informative features reduces bias."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Hard",
      text: "According to Lecture 02 (Bias-Variance Trade-off), what causes High Variance (Overfitting) and which remedies address it?",
      options: [
        "High sensitivity to training noise causes the model to memorize training samples and fail on test data; fix using regularization, reducing complexity, or collecting more data.",
        "The model is too rigid to fit the training set; fix by adding higher polynomial degrees.",
        "High variance eliminates irreducible error completely.",
        "High variance occurs only when using unsupervised learning."
      ],
      correctIndex: 0,
      explanation: "High Variance (Overfitting) means memorizing training noise. Regularization (L1/L2), reducing model complexity, or adding more training data reduces variance."
    },

    // --- 2. Linear and Polynomial Regression (Lec-03, Lec-04) ---
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "In Ordinary Least Squares (OLS) Linear Regression (Lecture 03), what quantity is minimized by the cost function?",
      options: [
        "The sum of absolute residuals.",
        "The sum of squared residuals (RSS).",
        "The product of predictions and actual targets.",
        "The classification accuracy score."
      ],
      correctIndex: 1,
      explanation: "OLS minimizes the Residual Sum of Squares (RSS = Σ(y_i - ŷ_i)²) to find the optimal intercept and slope coefficients."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Easy",
      text: "In a simple linear regression equation ŷ = β₀ + β₁x, what do β₀ and β₁ represent?",
      options: [
        "β₀ is the y-intercept (predicted value when x = 0), and β₁ is the slope (change in ŷ per 1-unit increase in x).",
        "β₀ is the slope and β₁ is the residual error.",
        "β₀ is the test set size and β₁ is the number of features.",
        "β₀ is the maximum target value and β₁ is the minimum target value."
      ],
      correctIndex: 0,
      explanation: "In OLS linear regression, β₀ is the intercept and β₁ is the coefficient (slope) measuring how ŷ changes per unit increase in x."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "What is a 'residual' in Linear Regression?",
      options: [
        "The difference between the actual target value and the predicted value (y - ŷ).",
        "The sum of all input feature values in a row.",
        "The ratio of training rows to testing rows.",
        "The square root of the intercept coefficient."
      ],
      correctIndex: 0,
      explanation: "For each data point, the residual e_i = y_i - ŷ_i measures the vertical prediction error from the fitted regression line."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Hard",
      text: "How does increasing the polynomial degree affect the Bias-Variance trade-off in Polynomial Regression?",
      options: [
        "Higher degree reduces bias (fits curves better) but increases variance (risks overfitting training noise).",
        "Higher degree increases bias and forces the line to become flatter.",
        "Degree has no effect on model complexity or overfitting.",
        "Higher degree always reduces both training error and test error to zero."
      ],
      correctIndex: 0,
      explanation: "Low degree (e.g., degree 1 on curved data) underfits (high bias); very high degree bends sharply through noise and overfits (high variance)."
    },

    // --- 3. Feature Engineering (Lec-04, Lec-11 Titanic, Project) ---
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "Why is Polynomial Regression considered a linear model despite learning curved, non-linear boundaries (Lecture 04)?",
      options: [
        "Because the relationships between input features remain strictly linear.",
        "Because it is linear in terms of the coefficients (parameters), even though the input features are raised to powers.",
        "Because it always produces straight decision lines.",
        "Because it only supports features raised to the power of 1."
      ],
      correctIndex: 1,
      explanation: "Polynomial Regression creates transformed features (x², x³, x₁x₂), but the equation remains a linear combination of the learned coefficients (β₀, β₁, β₂, ...)."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Easy",
      text: "In the Titanic case study (Lecture 11), why is the median commonly used to impute missing 'Age' values instead of dropping every row or blindly using the mean?",
      options: [
        "The median preserves rows and is less distorted by extreme outlier ages than the mean.",
        "The median converts numeric ages into text categories.",
        "Pandas does not support computing the mean of a column.",
        "Imputing with the median automatically scales all columns to [0, 1]."
      ],
      correctIndex: 0,
      explanation: "Imputing missing Age values with the median retains training samples while avoiding pull from extreme values."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "When building a degree-2 PolynomialFeatures transformation on two inputs (x₁, x₂), what new terms are created besides the original x₁ and x₂?",
      options: [
        "Squared terms (x₁², x₂²) and the interaction cross-product term (x₁·x₂) (plus optional bias 1).",
        "Only binary 0/1 dummy columns.",
        "Only the average (x₁ + x₂) / 2.",
        "Only the Euclidean distance between x₁ and x₂."
      ],
      correctIndex: 0,
      explanation: "PolynomialFeatures(degree=2) generates all powers and cross-products up to degree 2: [1, x₁, x₂, x₁², x₁x₂, x₂²]."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Hard",
      text: "Why does the Titanic project combine numeric preprocessing and categorical encoding inside a ColumnTransformer + Pipeline?",
      options: [
        "To apply StandardScaler strictly to numeric columns and OneHotEncoder strictly to categorical columns cleanly inside training/CV without data leakage.",
        "Because scikit-learn forbids having both numeric and categorical features in the same dataset.",
        "To convert all numeric columns into strings before Random Forest training.",
        "Because ColumnTransformer replaces the need for a target column y."
      ],
      correctIndex: 0,
      explanation: "ColumnTransformer routes numeric features to StandardScaler and categorical features to OneHotEncoder inside one Pipeline, ensuring consistent, leak-free transforms across train, CV, and test."
    },

    // --- 4. Encoding Categorical Variables (Lec-05, Project) ---
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Easy",
      text: "When should you use One-Hot Encoding instead of Label Encoding (Lecture 05)?",
      options: [
        "When categorical values have no intrinsic mathematical order (nominal features, such as City or EmploymentType).",
        "When a feature has a clear ranked sequence (e.g., Low, Medium, High).",
        "When you want to convert continuous numeric columns into text.",
        "When the target variable is continuous regression data."
      ],
      correctIndex: 0,
      explanation: "One-Hot Encoding converts nominal categories into binary 0/1 columns so models do not assume a false numeric ranking."
    },
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Medium",
      text: "Why do we set drop_first=True in pd.get_dummies() or drop='first' in OneHotEncoder for linear models (Lecture 05)?",
      options: [
        "To avoid the Dummy Variable Trap (perfect multicollinearity), because the Kth binary column is completely predictable from the other K - 1 columns.",
        "Because the first category always contains missing values.",
        "To increase the number of columns from K to K + 1.",
        "Because Python lists cannot store more than two binary columns."
      ],
      correctIndex: 0,
      explanation: "If all K dummy columns are included, they sum to 1 for every row (perfect multicollinearity). Dropping one reference category leaves K - 1 independent columns."
    },
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Hard",
      text: "What happens if you mistakenly apply Label Encoding (0, 1, 2) to a nominal feature like City = {'New York', 'Chicago', 'Miami'} in Linear Regression or KNN?",
      options: [
        "The model falsely interprets numeric ordering and distances (e.g., Miami = 2 is 'twice' Chicago = 1 and farther from New York = 0).",
        "The model automatically converts the integers back into one-hot vectors.",
        "Accuracy always increases to 100%.",
        "Linear Regression drops the column automatically."
      ],
      correctIndex: 0,
      explanation: "Numeric codes on unordered categories trick distance-based (KNN, SVM) and linear models into treating arbitrary integer gaps as meaningful magnitudes."
    },

    // --- 5. Feature Scaling (Lec-06, Project) ---
    {
      chapter: "Feature Scaling",
      difficulty: "Medium",
      text: "Which of the following algorithms is heavily affected by differences in feature scales (Lecture 06)?",
      options: [
        "Decision Trees.",
        "Naive Bayes.",
        "K-Nearest Neighbors (KNN).",
        "Random Forests."
      ],
      correctIndex: 2,
      explanation: "KNN (along with SVM and K-Means) relies on distance calculations. Large-scale features like Fare dominate small-scale features like Age unless scaled."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Easy",
      text: "What is the key difference between Standardization (StandardScaler) and Normalization (MinMaxScaler) covered in Lecture 06?",
      options: [
        "Standardization centers data to mean 0 and standard deviation 1: z = (x - μ)/σ; Normalization rescales values to [0, 1]: (x - x_min)/(x_max - x_min).",
        "Standardization forces values into [0, 1]; Normalization forces mean to 0 and std to 1.",
        "Standardization only works on text categories; Normalization only works on labels y.",
        "There is no difference; both return identical numbers on every dataset."
      ],
      correctIndex: 0,
      explanation: "StandardScaler produces Z-scores (mean 0, std 1), whereas MinMaxScaler compresses every feature into the fixed interval [0, 1]."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Medium",
      text: "Why are Decision Trees and Random Forests not sensitive to feature scaling?",
      options: [
        "Because tree splits only compare feature threshold orderings (e.g., Fare <= 50), not Euclidean distances between rows.",
        "Because Decision Trees automatically run StandardScaler internally.",
        "Because Decision Trees only accept binary 0/1 features.",
        "Because Gini Impurity divides every feature by its standard deviation."
      ],
      correctIndex: 0,
      explanation: "Scaling preserves the rank order of values, so the optimal split threshold and Gini/Entropy reductions remain unchanged."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Hard",
      text: "Why must StandardScaler be fit ONLY on X_train and then applied via transform() to X_test?",
      options: [
        "Fitting on X_test leaks test-set mean and standard deviation into training, causing overly optimistic evaluation scores.",
        "Calling transform() on X_train raises a Python syntax error.",
        "StandardScaler cannot compute mean on fewer than 1,000 rows.",
        "X_test should never be scaled even if X_train was scaled."
      ],
      correctIndex: 0,
      explanation: "Test data represents unseen future observations; scaling parameters (μ, σ) must come strictly from training data."
    },

    // --- 6. L1 and L2 regularization (Lec-07 part 1 & 2) ---
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Hard",
      text: "What is the key theoretical difference between Lasso (L1) and Ridge (L2) regularization (Lecture 07)?",
      options: [
        "Ridge forces coefficients to be exactly zero, while Lasso shrinks them close to zero.",
        "Lasso forces some coefficients to be exactly zero (performing feature selection), while Ridge shrinks coefficients close to zero but retains all features.",
        "L1 uses squared weight parameters, whereas L2 uses absolute values.",
        "Ridge is only used for classification, while Lasso is only used for regression."
      ],
      correctIndex: 1,
      explanation: "Lasso (L1) penalizes Σ|w_j| (diamond constraint), pushing irrelevant weights to exact zero. Ridge (L2) penalizes Σw_j² (circular constraint), shrinking weights smoothly without zeroing them out."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Easy",
      text: "What is the primary goal of adding L1 (Lasso) or L2 (Ridge) regularization to Linear Regression?",
      options: [
        "To penalize large coefficients, reduce model variance, and prevent overfitting.",
        "To increase model variance so training error always reaches 0.",
        "To convert a regression problem into K-Means clustering.",
        "To eliminate the need for training data."
      ],
      correctIndex: 0,
      explanation: "Regularization adds a penalty on coefficient magnitudes to keep the model simpler and improve generalization on unseen test data."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Medium",
      text: "In Lasso and Ridge Regression, what happens when the regularization hyperparameter alpha is set to 0?",
      options: [
        "The penalty disappears completely and the model reduces to ordinary OLS Linear Regression.",
        "All slope coefficients are forced to exact zero.",
        "The model switches to Logistic Regression.",
        "Training accuracy becomes 0%."
      ],
      correctIndex: 0,
      explanation: "When alpha = 0, RSS + 0 × Penalty = RSS, which is standard unregularized OLS."
    },

    // --- 7. Evaluating Classification model (Lec-08 part 1 & 2, Project) ---
    {
      chapter: "Evaluating Classification model",
      difficulty: "Medium",
      text: "Under what scenario should you prioritize Recall over Precision (Lecture 08)?",
      options: [
        "In a spam email filter where blocking legitimate emails (false positives) is the main concern.",
        "In medical diagnostics for a serious illness where missing a positive case (false negative) must be minimized.",
        "In a recommendation system where showing fewer, ultra-accurate suggestions is preferred.",
        "Whenever you want to ignore False Negatives completely."
      ],
      correctIndex: 1,
      explanation: "Recall = TP / (TP + FN) measures the fraction of actual positives detected. Minimizing false negatives is critical in disease screening."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Easy",
      text: "Why is F1-Score defined as the harmonic mean rather than the simple arithmetic average of Precision and Recall (Lecture 08)?",
      options: [
        "Because the harmonic mean penalizes extreme imbalance, requiring BOTH Precision and Recall to be high for a high F1-Score.",
        "Because the harmonic mean is always larger than the arithmetic mean.",
        "Because F1-Score ignores True Positives.",
        "Because Precision and Recall cannot be added together."
      ],
      correctIndex: 0,
      explanation: "If Precision = 1.0 and Recall = 0.0, arithmetic average is 0.50, whereas harmonic mean F1 = 0.0 — accurately exposing the broken classifier."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Hard",
      text: "What does the ROC curve plot across varying classification probability thresholds (Lecture 08 Part 2)?",
      options: [
        "True Positive Rate (Recall) on the y-axis against False Positive Rate on the x-axis.",
        "Accuracy on the y-axis against the number of features on the x-axis.",
        "Residuals on the y-axis against predicted prices on the x-axis.",
        "Inertia (WCSS) on the y-axis against K clusters on the x-axis."
      ],
      correctIndex: 0,
      explanation: "The ROC curve plots TPR vs FPR across all probability thresholds, and ROC-AUC summarizes the area under that curve (1.0 = perfect, 0.5 = random guessing)."
    },

    // --- 8. Logistic Regression (Lec-09) ---
    {
      chapter: "Logistic Regression",
      difficulty: "Medium",
      text: "What is the purpose of the Sigmoid function in Logistic Regression (Lecture 09)?",
      options: [
        "To perform linear dimensionality reduction.",
        "To map arbitrary continuous linear scores z into a probability value between 0 and 1.",
        "To scale input features to zero mean and unit variance.",
        "To split decision tree nodes using Gini Impurity."
      ],
      correctIndex: 1,
      explanation: "The Sigmoid function P(y=1|x) = 1 / (1 + e^-z) squashes any real number z into (0, 1), representing the predicted probability of the positive class."
    },
    {
      chapter: "Logistic Regression",
      difficulty: "Easy",
      text: "Despite having 'Regression' in its name, what type of machine learning task is Logistic Regression used for?",
      options: [
        "Supervised Classification (predicting class probabilities and discrete class labels).",
        "Unsupervised Clustering of unlabeled data.",
        "Predicting unbounded continuous house prices directly.",
        "Generating bootstrap samples."
      ],
      correctIndex: 0,
      explanation: "Logistic Regression models class probabilities via the sigmoid function to solve classification tasks (such as Titanic survival or Titanic survival)."
    },
    {
      chapter: "Logistic Regression",
      difficulty: "Hard",
      text: "At what value of the linear score z = w·x + b does the Sigmoid function output exactly P(y = 1 | x) = 0.50?",
      options: [
        "z = 0",
        "z = 1",
        "z = -1",
        "z = 0.5"
      ],
      correctIndex: 0,
      explanation: "When z = 0, P(y=1|x) = 1 / (1 + e⁰) = 1 / (1 + 1) = 0.50 — which forms the default linear decision boundary."
    },

    // --- 9. K -nearest neighbour (KNN) Classifier (Module III Lec-03, Lec-10, Lec-11) ---
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Medium",
      text: "How does setting a very small value of K (e.g., K = 1) affect a KNN model (Lecture 10)?",
      options: [
        "It increases bias and decreases variance, smoothing decision boundaries.",
        "It increases variance and decreases bias, making the model highly sensitive to noise (overfitting).",
        "It has no mathematical impact on decision boundaries.",
        "It converts classification into unsupervised clustering."
      ],
      correctIndex: 1,
      explanation: "Very small K fits individual noisy points closely (high variance / overfitting), whereas large K averages wider neighborhoods (smooth boundary / high bias)."
    },
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Easy",
      text: "What are the core steps of the KNN classification algorithm taught in Module III Lecture 03 and Lecture 10?",
      options: [
        "Choose K and a distance metric → compute distance from the query point to all training points → pick the K closest neighbors → predict via majority vote.",
        "Compute OLS slope and intercept → apply sigmoid function → threshold at 0.5.",
        "Randomly initialize K centroids → assign points → update centroid means.",
        "Calculate Gini Impurity → split root node → prune leaves."
      ],
      correctIndex: 0,
      explanation: "KNN is a non-parametric instance-based classifier that predicts the majority class among the K nearest training coordinates."
    },
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Medium",
      text: "Why is an odd value of K (like K = 3, 5, or 7) commonly chosen in binary KNN classification?",
      options: [
        "To prevent majority-vote ties between the two classes.",
        "Because Euclidean distance only works with odd numbers.",
        "Because scikit-learn raises an error for even K.",
        "Because odd K eliminates the need for feature scaling."
      ],
      correctIndex: 0,
      explanation: "In binary classification, an odd number of neighbors guarantees a clear majority without a 50/50 tie."
    },

    // --- 10. Decision Tree Classifier (Lec-12, Lec-13) ---
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Easy",
      text: "Which metrics are used in Lecture 12 to measure node purity or disorder in a Decision Tree Classifier?",
      options: [
        "Ordinary Least Squares (OLS) error.",
        "Gini Impurity and Entropy.",
        "Euclidean coordinate distance.",
        "WCSS Inertia."
      ],
      correctIndex: 1,
      explanation: "Decision Trees split nodes to maximize purity (Information Gain) using Gini Impurity or Entropy."
    },
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Medium",
      text: "What happens if a Decision Tree Classifier is grown with no depth or leaf limits (unpruned)?",
      options: [
        "It keeps splitting until leaves are pure, memorizing training noise and causing high variance (overfitting).",
        "It stops after 1 split and severely underfits.",
        "It automatically converts into a Linear Regression model.",
        "Its Gini Impurity increases at every split."
      ],
      correctIndex: 0,
      explanation: "Unconstrained trees overfit training data. Setting max_depth, min_samples_split, and min_samples_leaf controls tree growth and variance."
    },
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Easy",
      text: "What are the Gini Impurity and Entropy of a completely pure Decision Tree leaf node (where 100% of samples belong to one class)?",
      options: [
        "Both Gini Impurity and Entropy equal 0.",
        "Both Gini Impurity and Entropy equal 1.",
        "Gini equals 0.5 and Entropy equals 1.0.",
        "Both cannot be computed."
      ],
      correctIndex: 0,
      explanation: "A pure node has p = 1 for one class and 0 for others: Gini = 1 - 1² = 0, and Entropy = -1·log₂(1) = 0."
    },

    // --- 11. Voting Classifier (Lec-14, Lec-15) ---
    {
      chapter: "Voting Classifier",
      difficulty: "Medium",
      text: "What is the difference between 'hard' voting and 'soft' voting in a Voting Classifier (Lecture 14)?",
      options: [
        "Hard voting averages predicted probabilities; soft voting uses majority class votes.",
        "Hard voting uses majority class label votes; soft voting averages predicted class probabilities.",
        "Hard voting is only for regression; soft voting is only for clustering.",
        "Soft voting ignores all classifier probabilities."
      ],
      correctIndex: 1,
      explanation: "Hard voting picks the class predicted by the most base classifiers; soft voting averages predicted class probabilities across all models."
    },
    {
      chapter: "Voting Classifier",
      difficulty: "Easy",
      text: "In Lecture 15 (Voting Classifier on Titanic Dataset), why do we combine different model types (such as Logistic Regression, KNN, and Decision Tree) in one Voting Classifier?",
      options: [
        "Different algorithms make different kinds of mistakes, so ensembling diverse models cancels individual errors and improves overall accuracy.",
        "Because scikit-learn forbids training Logistic Regression alone on Titanic.",
        "To guarantee training runs 10x faster than a single model.",
        "To remove all categorical columns from the dataset."
      ],
      correctIndex: 0,
      explanation: "Combining diverse base classifiers reduces individual model weaknesses and typically achieves stronger generalization."
    },

    // --- 12. Bootstrap (Lec-16 part-0) ---
    {
      chapter: "Bootstrap",
      difficulty: "Easy",
      text: "What does the statistical term 'Bootstrapping' refer to (Lecture 16 Part 0)?",
      options: [
        "Scaling weights to align with unit coordinates.",
        "Sampling rows randomly WITH replacement from a dataset to construct new subsets of size N.",
        "Converting continuous features into discrete categories.",
        "Splitting a dataset strictly without replacement."
      ],
      correctIndex: 1,
      explanation: "Bootstrapping creates resampled datasets by drawing rows randomly WITH replacement, so some rows appear multiple times and others are left out (Out-of-Bag)."
    },
    {
      chapter: "Bootstrap",
      difficulty: "Medium",
      text: "As dataset size N grows large, approximately what percentage of original rows are NOT selected (Out-of-Bag) in a single bootstrap sample of size N?",
      options: [
        "About 36.8% (e⁻¹)",
        "Exactly 50.0%",
        "About 10.0%",
        "Exactly 0%"
      ],
      correctIndex: 0,
      explanation: "The probability an observation is never picked in N draws with replacement is (1 - 1/N)^N → 1/e ≈ 36.8%, leaving ~63.2% unique rows inside the sample."
    },

    // --- 13. Bagging and Random Forest (Lec-16 part-1 & part-2, Project) ---
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Medium",
      text: "How does a Random Forest decorrelate individual trees compared to standard Bagging (Lecture 16)?",
      options: [
        "By training trees sequentially on the residuals of previous trees.",
        "By selecting a random subset of features at each node split, in addition to bootstrap row sampling.",
        "By using L1 regularization in linear equations.",
        "By mapping coordinates with RBF kernels."
      ],
      correctIndex: 1,
      explanation: "Bagging bootstraps rows only. Random Forest adds random feature selection at each split so one strong feature doesn't dominate every tree."
    },
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Easy",
      text: "What does the acronym 'Bagging' stand for, and what is its main statistical benefit (Lecture 16)?",
      options: [
        "Bootstrap Aggregating — averaging many independent bootstrap-trained models to reduce variance (overfitting).",
        "Binary Aggregation — converting multiclass labels into binary 0/1 labels.",
        "Balanced Grouping — grouping unlabeled rows into K clusters.",
        "Bias Augmentation — intentionally increasing bias on linear models."
      ],
      correctIndex: 0,
      explanation: "Bagging = Bootstrap Aggregating. Combining predictions across many bootstrap trees substantially reduces variance."
    },

    // --- 14. Support Vector Machine (Lec-17 to Lec-20, OVO.svm) ---
    {
      chapter: "Support Vector Machine",
      difficulty: "Hard",
      text: "What is the 'Kernel Trick' in Support Vector Machines (Lecture 17 Theory 3)?",
      options: [
        "Modifying the learning rate recursively over iterations.",
        "Projecting non-linearly separable data into higher dimensions so a linear hyperplane can separate classes, without explicitly computing high-dimensional coordinates.",
        "Splitting decision nodes using Gini Impurity.",
        "Running GridSearchCV to tune K in K-Means."
      ],
      correctIndex: 1,
      explanation: "Kernel functions (like RBF and Polynomial) compute inner products in high-dimensional spaces efficiently, enabling non-linear SVM decision boundaries."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Easy",
      text: "In an SVM, what are 'Support Vectors' (Lecture 17 Theory 1)?",
      options: [
        "The critical data points closest to the decision boundary that lie on or inside the margin and define the optimal hyperplane.",
        "All observations located farthest away from the boundary.",
        "The column headers of a Pandas DataFrame.",
        "The cluster centers produced by K-Means."
      ],
      correctIndex: 0,
      explanation: "Only the Support Vectors determine the maximum-margin separating hyperplane; moving distant non-support points does not change the boundary."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "In Lecture 17 Theory 2, how does the SVM regularization parameter C control the soft margin?",
      options: [
        "High C enforces a strict narrow margin (penalizes errors heavily, risking overfitting); low C allows a wider margin that tolerates more misclassifications.",
        "High C creates a wider margin; low C forces zero training errors.",
        "C specifies the number of nearest neighbors.",
        "C sets the polynomial degree of the kernel."
      ],
      correctIndex: 0,
      explanation: "High C penalizes margin violations strongly (tight boundary, higher variance); low C relaxes the margin for smoother generalization."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "In the RBF kernel SVM lecture (Lecture 18), what does the hyperparameter gamma control?",
      options: [
        "The radius of influence of individual support vectors (high gamma = tight local influence / overfitting; low gamma = broad smooth boundary).",
        "The number of cross-validation folds.",
        "The percentage of rows dropped during train_test_split.",
        "The number of trees in the ensemble."
      ],
      correctIndex: 0,
      explanation: "High gamma narrows each point's Gaussian influence, creating wiggly overfitting boundaries; low gamma widens influence, producing smoother boundaries."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "In the OVO (One-vs-One) Multiclass SVM lecture, how does OVO extend binary SVM to K > 2 classes?",
      options: [
        "By training one binary SVM classifier for every pair of classes — K(K - 1)/2 classifiers total — and predicting the class that wins the most pairwise votes.",
        "By converting all K classes into a single continuous regression target.",
        "By training only 1 binary SVM on the first two classes and ignoring the rest.",
        "By running K-Means clustering before SVM."
      ],
      correctIndex: 0,
      explanation: "One-vs-One (OVO) trains a separate binary SVM for each unique pair of classes, requiring C(K, 2) = K(K - 1)/2 binary models."
    },

    // --- 15. Cross Validation (Lec-21, Lec-22, Project) ---
    {
      chapter: "Cross Validation",
      difficulty: "Medium",
      text: "Why is K-Fold Cross-Validation preferred over a single train/test split (Lecture 21)?",
      options: [
        "Because it takes far less CPU time than fitting one model.",
        "Because each of the K folds serves as the validation set once, reducing split bias and providing a more reliable average performance estimate.",
        "Because it creates extra raw rows of data.",
        "Because it works without target labels y."
      ],
      correctIndex: 1,
      explanation: "A single split can be lucky or unlucky. K-Fold CV averages validation scores across all K distinct folds for a stable generalization estimate."
    },
    {
      chapter: "Cross Validation",
      difficulty: "Easy",
      text: "What is the purpose of GridSearchCV covered in Lecture 22 and the Titanic Project?",
      options: [
        "To exhaustively evaluate every hyperparameter combination in param_grid using K-fold cross-validation and identify the best-performing configuration.",
        "To plot scatter plots of features using Matplotlib.",
        "To impute missing numeric columns with the median.",
        "To convert Jupyter notebooks into HTML slides."
      ],
      correctIndex: 0,
      explanation: "GridSearchCV automates hyperparameter tuning by testing every grid combination via K-fold CV and storing the winner in best_params_ and best_estimator_."
    },

    // --- 16. Unsupervised machine learning (Module I, Lec-23) ---
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Easy",
      text: "Which of the following tasks belongs to Unsupervised Machine Learning (Lecture 23)?",
      options: [
        "Predicting housing prices using labeled sales records.",
        "Grouping customers into segments based on unlabeled purchase behavior (Clustering).",
        "Classifying Titanic passenger survival using Survived labels.",
        "Training a supervised Support Vector Classifier."
      ],
      correctIndex: 1,
      explanation: "Unsupervised learning works on unlabeled input features X (no target y), performing tasks like Clustering, Association analysis, and Dimensionality Reduction (PCA)."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "What are the three main unsupervised structures highlighted in Lecture 23 (Unsupervised Machine Learning)?",
      options: [
        "Clustering, Dimensionality Reduction (such as PCA), and Association patterns.",
        "Linear Regression, Logistic Regression, and Polynomial Regression.",
        "Confusion Matrix, Precision, and Recall.",
        "Bootstrap, Bagging, and Random Forest."
      ],
      correctIndex: 0,
      explanation: "Lecture 23 introduces Clustering (grouping similar rows), Associations (co-occurrence patterns), and Dimensionality Reduction (compressing correlated features via PCA)."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "What is the goal of Principal Component Analysis (PCA) in Unsupervised Learning?",
      options: [
        "To reduce the number of features by projecting X onto orthogonal components that retain the maximum amount of data variance.",
        "To classify labeled observations into binary classes.",
        "To drop rows that have missing values.",
        "To maximize training residuals."
      ],
      correctIndex: 0,
      explanation: "PCA transforms correlated features into fewer uncorrelated principal components ordered by explained variance."
    },

    // --- 17. K mean Clustering (Lec-24) ---
    {
      chapter: "K mean Clustering",
      difficulty: "Medium",
      text: "What does the 'Elbow Method' accomplish in K-Means clustering (Lecture 24)?",
      options: [
        "Finding the optimal learning rate for regression.",
        "Choosing the optimal number of clusters K by plotting inertia (WCSS) against K and identifying the bend ('elbow').",
        "Calculating classification accuracy against ground-truth labels.",
        "Selecting which categorical columns to drop."
      ],
      correctIndex: 1,
      explanation: "The Elbow Method plots K against inertia (within-cluster sum of squares). The elbow marks where additional clusters give diminishing inertia reduction."
    },
    {
      chapter: "K mean Clustering",
      difficulty: "Easy",
      text: "What objective does K-Means Clustering minimize as it iteratively updates cluster assignments and centroids (Lecture 24)?",
      options: [
        "Within-Cluster Sum of Squares (Inertia) — the sum of squared distances from each point to its assigned centroid.",
        "Gini Impurity of labeled classes.",
        "Binary Cross-Entropy Loss.",
        "L1 Lasso weight penalty."
      ],
      correctIndex: 0,
      explanation: "K-Means alternates assigning points to their nearest centroid and updating centroids to cluster means to minimize total within-cluster inertia."
    }
  ];

  // =========================================================================
  // 2. ON-SYLLABUS PROCEDURAL THEORY GENERATORS (ALL 17 CHAPTERS, 1,000+/CH)
  // =========================================================================

  // ---------- CH 1: Machine Learning Basic ----------
  const genMLBasic = [
    // Family 1: Train/Test Split Row Counts (Easy)
    (rng, chapter) => {
      const total = randInt(rng, 2, 160) * 50;
      const testPct = pick(rng, [10, 15, 20, 25, 30, 35, 40]);
      const trainPct = 100 - testPct;
      const askTrain = rng() < 0.5;
      const pct = askTrain ? trainPct : testPct;
      const ans = Math.round((total * pct) / 100);
      const dist = numericDistractors(rng, ans, [
        total - ans,
        Math.round(ans / 2),
        Math.round(total * 0.5),
        ans + 100
      ], v => `${Math.round(v).toLocaleString()} rows`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A dataset of ${total.toLocaleString()} observations is split with test_size = ${(testPct / 100).toFixed(2)} (${trainPct}% train / ${testPct}% test). How many rows go into the ${askTrain ? 'training' : 'test'} set?`,
        correct: `${ans.toLocaleString()} rows`,
        distractors: dist,
        explanation: `${total.toLocaleString()} × ${(pct / 100).toFixed(2)} = ${ans.toLocaleString()} rows belong to the ${askTrain ? 'training' : 'test'} set.`
      });
    },
    // Family 2: Bias-Variance Trade-off Diagnosis (Medium)
    (rng, chapter) => {
      const scenario = pick(rng, ['overfit', 'underfit', 'goodfit']);
      let trAcc, teAcc, correct, exp;
      if (scenario === 'overfit') {
        trAcc = randInt(rng, 93, 100);
        teAcc = trAcc - randInt(rng, 18, 35);
        correct = "High Variance (Overfitting) — the model memorized training noise and generalizes poorly to test data.";
        exp = `Training accuracy (${trAcc}%) is very high while test accuracy (${teAcc}%) drops by ${trAcc - teAcc}%, showing High Variance (Overfitting).`;
      } else if (scenario === 'underfit') {
        trAcc = randInt(rng, 52, 68);
        teAcc = trAcc - randInt(rng, 0, 4);
        correct = "High Bias (Underfitting) — the model is too simple to learn the training pattern.";
        exp = `Both training accuracy (${trAcc}%) and test accuracy (${teAcc}%) are low, indicating High Bias (Underfitting).`;
      } else {
        trAcc = randInt(rng, 88, 95);
        teAcc = trAcc - randInt(rng, 1, 3);
        correct = "Balanced Bias-Variance (Good Generalization) — strong accuracy on both training and test sets.";
        exp = `Both training (${trAcc}%) and test (${teAcc}%) accuracy are high with a tiny gap, indicating good generalization.`;
      }
      const models = ["KNN", "Decision Tree", "Polynomial Regression", "SVM", "Random Forest", "Logistic Regression"];
      const datasets = ["Titanic survival", "Titanic survival", "house price", "spam detection", "customer churn"];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `On the ${pick(rng, datasets)} task, a ${pick(rng, models)} model achieves ${trAcc}% training accuracy and ${teAcc}% test accuracy. Which Bias-Variance diagnosis applies?`,
        correct,
        distractors: [
          "High Variance (Overfitting) — the model memorized training noise and generalizes poorly to test data.",
          "High Bias (Underfitting) — the model is too simple to learn the training pattern.",
          "Balanced Bias-Variance (Good Generalization) — strong accuracy on both training and test sets.",
          "Zero Irreducible Error — no test set is required."
        ].filter(x => x !== correct),
        explanation: exp
      });
    },
    // Family 3: Generalization Error Equation: Total Error = Bias^2 + Variance + Irreducible Error (Hard)
    (rng, chapter) => {
      const bias = randInt(rng, 1, 20) / 2;
      const variance = randInt(rng, 2, 40) / 2;
      const irr = randInt(rng, 1, 20) / 2;
      const total = bias * bias + variance + irr;
      if (rng() < 0.6) {
        const dist = numericDistractors(rng, total, [
          bias + variance + irr,
          bias * bias + variance,
          bias * bias + variance * variance + irr,
          total + bias
        ], v => fmt(v, 2), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `Using the generalization error equation from Lecture 02 (Total Error = Bias² + Variance + Irreducible Error), compute Total Error when Bias = ${fmt(bias, 2)}, Variance = ${fmt(variance, 2)}, and Irreducible Error = ${fmt(irr, 2)}.`,
          correct: fmt(total, 2),
          distractors: dist,
          explanation: `Total Error = (${fmt(bias, 2)})² + ${fmt(variance, 2)} + ${fmt(irr, 2)} = ${fmt(bias * bias, 2)} + ${fmt(variance, 2)} + ${fmt(irr, 2)} = ${fmt(total, 2)}.`
        });
      } else {
        const dist = numericDistractors(rng, variance, [
          total - bias - irr,
          total - bias * bias,
          total + bias * bias - irr,
          Math.abs(bias * bias - irr)
        ], v => fmt(v, 2), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `If Total Generalization Error = ${fmt(total, 2)}, Bias = ${fmt(bias, 2)}, and Irreducible Error = ${fmt(irr, 2)}, what is the model's Variance?`,
          correct: fmt(variance, 2),
          distractors: dist,
          explanation: `Variance = Total Error - Bias² - Irreducible Error = ${fmt(total, 2)} - (${fmt(bias, 2)})² - ${fmt(irr, 2)} = ${fmt(variance, 2)}.`
        });
      }
    },
    // Family 4: Supervised (Regression / Classification) vs Unsupervised vs RL Identification (Easy)
    (rng, chapter) => {
      const items = [
        { desc: "predicting house selling prices in dollars from labeled sales data", ans: "Supervised Learning (Regression)" },
        { desc: "predicting monthly store sales amount from historical ad spend", ans: "Supervised Learning (Regression)" },
        { desc: "predicting Titanic survival (Yes/No) from labeled customer history", ans: "Supervised Learning (Classification)" },
        { desc: "predicting Titanic passenger survival (0/1) from labeled passenger features", ans: "Supervised Learning (Classification)" },
        { desc: "detecting whether an email is Spam or Not Spam using labeled emails", ans: "Supervised Learning (Classification)" },
        { desc: "grouping unlabeled customers into behavioral segments", ans: "Unsupervised Learning (Clustering)" },
        { desc: "compressing unlabeled correlated features with PCA", ans: "Unsupervised Learning (Dimensionality Reduction)" },
        { desc: "training a game bot to play Chess through trial and reward feedback", ans: "Reinforcement Learning" }
      ];
      const item = pick(rng, items);
      const n = randInt(rng, 2, 95) * 100;
      const p = randInt(rng, 3, 25);
      const cats = [
        "Supervised Learning (Regression)",
        "Supervised Learning (Classification)",
        "Unsupervised Learning (Clustering)",
        "Unsupervised Learning (Dimensionality Reduction)",
        "Reinforcement Learning"
      ];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A dataset with ${n.toLocaleString()} rows and ${p} features is used for ${item.desc}. Which ML category from the course does this represent?`,
        correct: item.ans,
        distractors: sampleUnique(rng, cats.filter(c => c !== item.ans), 3),
        explanation: `Because the task involves ${item.desc}, it falls under ${item.ans}.`
      });
    },
    // Family 5: Feature Matrix X and Target Vector y Shapes (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 5, 90) * 50;
      const totalCols = randInt(rng, 4, 30);
      const featCols = totalCols - 1;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A clean dataset has ${n} rows and ${totalCols} columns (1 target column y and the remaining columns as input features X). What are the shapes of X and y?`,
        correct: `X: (${n}, ${featCols}), y: (${n},)`,
        distractors: [
          `X: (${n}, ${totalCols}), y: (${n},)`,
          `X: (${featCols}, ${n}), y: (${n},)`,
          `X: (${n}, 1), y: (${n}, ${featCols})`
        ],
        explanation: `Separating 1 target column leaves ${totalCols} - 1 = ${featCols} feature columns: X has shape (${n}, ${featCols}) and 1D target y has shape (${n},).`
      });
    }
  ];

  // ---------- CH 2: Linear and Polynomial Regression ----------
  const genLinReg = [
    // Family 1: Linear Regression Prediction (Easy)
    (rng, chapter) => {
      const b0 = randInt(rng, 5, 60);
      const b1 = randInt(rng, 1, 15);
      const b2 = randInt(rng, -6, 12);
      const x1 = randInt(rng, 2, 20);
      const x2 = randInt(rng, 1, 10);
      const yHat = b0 + b1 * x1 + b2 * x2;
      const s2 = b2 >= 0 ? `+ ${b2}` : `- ${Math.abs(b2)}`;
      const dist = numericDistractors(rng, yHat, [
        b1 * x1 + b2 * x2,
        b0 + b1 * x1 - b2 * x2,
        b0 + b1 * x2 + b2 * x1,
        yHat + b1
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `An OLS Linear Regression model has equation ŷ = ${b0} + ${b1}x₁ ${s2}x₂. What is the predicted value ŷ when x₁ = ${x1} and x₂ = ${x2}?`,
        correct: fmt(yHat, 2),
        distractors: dist,
        explanation: `Substitute x₁ = ${x1} and x₂ = ${x2}: ŷ = ${b0} + ${b1}(${x1}) ${s2}(${x2}) = ${fmt(yHat, 2)}.`
      });
    },
    // Family 2: Residual, RSS, MSE, RMSE, MAE Calculation (Medium/Hard)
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
      const ans = metric === 'RSS' ? rss : metric === 'MSE' ? mse : metric === 'RMSE' ? rmse : mae;
      const dist = numericDistractors(rng, ans, [rss, mse, rmse, mae, ans * 2], v => fmt(v, 2), false);
      const pairs = actual.map((y, i) => `(y=${y}, ŷ=${pred[i]})`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: metric === 'RMSE' ? 'Hard' : 'Medium',
        text: `For 4 test observations ${pairs}, compute the ${metric} of the regression model.`,
        correct: fmt(ans, 2),
        distractors: dist,
        explanation: `Residuals (y - ŷ) = [${errs.join(', ')}]. RSS = ${rss}, MSE = ${fmt(mse, 2)}, RMSE = ${fmt(rmse, 2)}, MAE = ${fmt(mae, 2)}. Thus ${metric} = ${fmt(ans, 2)}.`
      });
    },
    // Family 3: R^2 Computation from SS_res and SS_tot (Medium)
    (rng, chapter) => {
      const ssTot = randInt(rng, 4, 45) * 25;
      const ratio = randInt(rng, 2, 18) / 20;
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
        text: `An OLS model produces Residual Sum of Squares RSS = ${ssRes} and Total Sum of Squares TSS = ${ssTot}. What is R² = 1 - (RSS / TSS)?`,
        correct: fmt(r2, 3),
        distractors: dist,
        explanation: `R² = 1 - (${ssRes} / ${ssTot}) = 1 - ${fmt(ssRes / ssTot, 3)} = ${fmt(r2, 3)}.`
      });
    },
    // Family 4: Polynomial Regression Curve Evaluation (Hard)
    (rng, chapter) => {
      const b0 = randInt(rng, -5, 15);
      const b1 = randInt(rng, -4, 6);
      const b2 = randInt(rng, 1, 5);
      const x = randInt(rng, -4, 6);
      const yHat = b0 + b1 * x + b2 * x * x;
      const dist = numericDistractors(rng, yHat, [
        b0 + b1 * x + b2 * x,
        b0 + b1 * x - b2 * x * x,
        b1 * x + b2 * x * x,
        yHat + b2
      ], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A degree-2 Polynomial Regression model is ŷ = ${b0} ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}x + ${b2}x². What is ŷ when x = ${x}?`,
        correct: fmt(yHat, 2),
        distractors: dist,
        explanation: `ŷ = ${b0} + (${b1})(${x}) + ${b2}(${x})² = ${b0} + ${b1 * x} + ${b2 * x * x} = ${fmt(yHat, 2)}.`
      });
    }
  ];

  // ---------- CH 3: Feature Engineering ----------
  const genFeatEng = [
    // Family 1: PolynomialFeatures Output Column Count (Medium/Hard)
    (rng, chapter) => {
      const p = randInt(rng, 2, 11);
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
        text: `Using PolynomialFeatures(degree=${d}, include_bias=${includeBias ? 'True' : 'False'}) from Lecture 04 on p = ${p} input features, how many total feature columns are generated?`,
        correct: `${total} features`,
        distractors: dist,
        explanation: `Total degree-${d} polynomial terms including bias is C(p+d, d) = C(${p + d}, ${d}) = ${comb(p + d, d)}. With include_bias=${includeBias ? 'True' : 'False'}, output count = ${total}.`
      });
    },
    // Family 2: Titanic-Style Missing Value Imputation (Median vs Mean) (Easy)
    (rng, chapter) => {
      const base = randInt(rng, 18, 45);
      const vals = [base, base + randInt(rng, 1, 4), base + randInt(rng, 5, 9), base + randInt(rng, 10, 14), base + randInt(rng, 40, 90)];
      const sorted = vals.slice().sort((a, b) => a - b);
      const median = sorted[2];
      const mean = sorted.reduce((a, b) => a + b, 0) / 5;
      const askMedian = rng() < 0.6;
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
        text: `In a Titanic-style preprocessing step, observed Age values are [${vals.join(', ')}] with one missing entry. What value fills the missing entry under ${askMedian ? 'Median' : 'Mean'} imputation?`,
        correct: fmt(ans, 2),
        distractors: dist,
        explanation: askMedian
          ? `Sorted values are [${sorted.join(', ')}]. The middle (3rd) value is the median = ${median}, resisting the outlier ${sorted[4]}.`
          : `Mean = (${sorted.join(' + ')}) / 5 = ${fmt(mean, 2)}.`
      });
    },
    // Family 3: Interaction Term Value Evaluation (Easy/Medium)
    (rng, chapter) => {
      const x1 = randInt(rng, -5, 12);
      const x2 = randInt(rng, -5, 12);
      if (x1 === 0 || x2 === 0 || x1 === x2) return null;
      const ask = pick(rng, ['x1^2', 'x2^2', 'x1*x2']);
      const ans = ask === 'x1^2' ? x1 * x1 : ask === 'x2^2' ? x2 * x2 : x1 * x2;
      const dist = numericDistractors(rng, ans, [
        x1 * x1, x2 * x2, x1 * x2, x1 + x2, x1 * 2
      ], v => fmt(v, 1));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `When PolynomialFeatures(degree=2) transforms a row [x₁ = ${x1}, x₂ = ${x2}], what is the engineered feature value for the term ${ask}?`,
        correct: fmt(ans, 1),
        distractors: dist,
        explanation: `With x₁ = ${x1} and x₂ = ${x2}, ${ask} evaluates to ${ans}.`
      });
    },
    // Family 4: Interaction-Only Feature Count (Hard)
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
        text: `If you apply PolynomialFeatures(degree=2, interaction_only=True, include_bias=${includeBias ? 'True' : 'False'}) to p = ${p} features, how many columns result?`,
        correct: `${total} columns`,
        distractors: dist,
        explanation: `interaction_only=True keeps ${p} original features + C(${p}, 2) = ${pairs} pairwise cross-products${includeBias ? ' + 1 bias' : ''} = ${total} columns (excluding squared terms).`
      });
    }
  ];

  // ---------- CH 4: Encoding Categorical Variables ----------
  const genEncoding = [
    // Family 1: Column Count After One-Hot vs Dummy Coding (drop_first=True) (Easy/Medium)
    (rng, chapter) => {
      const numFeat = randInt(rng, 2, 14);
      const k1 = randInt(rng, 2, 10);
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
        text: `A dataset has ${numFeat} numeric columns plus 2 nominal categorical columns with ${k1} and ${k2} unique categories. How many total feature columns exist after ${dropFirst ? "Dummy Coding (drop_first=True)" : "Full One-Hot Encoding (drop_first=False)"}?`,
        correct: `${total} columns`,
        distractors: dist,
        explanation: dropFirst
          ? `Dummy coding drops 1 reference level per categorical feature: ${numFeat} + (${k1}-1) + (${k2}-1) = ${total} columns.`
          : `Full One-Hot Encoding creates K binary columns per categorical feature: ${numFeat} + ${k1} + ${k2} = ${total} columns.`
      });
    },
    // Family 2: Three-Category Column Count (Medium)
    (rng, chapter) => {
      const m = randInt(rng, 1, 10);
      const k1 = randInt(rng, 2, 7);
      const k2 = randInt(rng, 3, 8);
      const k3 = randInt(rng, 2, 6);
      const ans = m + (k1 - 1) + (k2 - 1) + (k3 - 1);
      const dist = numericDistractors(rng, ans, [
        m + k1 + k2 + k3,
        (k1 - 1) + (k2 - 1) + (k3 - 1),
        m + k1 + k2 + k3 - 1,
        m + 3
      ], v => `${Math.round(v)} columns`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Like the Titanic project, a DataFrame has ${m} numeric column(s) and 3 nominal categorical columns with ${k1}, ${k2}, and ${k3} unique categories. After OneHotEncoder(drop='first'), how many columns are in X?`,
        correct: `${ans} columns`,
        distractors: dist,
        explanation: `${m} + (${k1}-1) + (${k2}-1) + (${k3}-1) = ${ans} columns.`
      });
    },
    // Family 3: Reference Category / Dummy Variable Trap Interpretation (Hard)
    (rng, chapter) => {
      const refVal = randInt(rng, 20, 140);
      const delta = randInt(rng, -30, 50);
      if (delta === 0) return null;
      const pred = refVal + delta;
      const pairs = [
        ['Government', 'Private'],
        ['No', 'Yes'],
        ['Class A', 'Class B'],
        ['Standard', 'Premium']
      ];
      const [baseCat, otherCat] = pick(rng, pairs);
      const dist = numericDistractors(rng, pred, [delta, refVal, refVal - delta, pred + 10], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `In linear regression with drop_first=True, "${baseCat}" is the dropped baseline category. If intercept β₀ = ${refVal} and dummy coefficient β_${otherCat} = ${delta}, what is the predicted baseline value for "${otherCat}" (when other features = 0)?`,
        correct: fmt(pred, 2),
        distractors: dist,
        explanation: `Intercept β₀ = ${refVal} gives the "${baseCat}" baseline; for "${otherCat}" (dummy = 1), ŷ = ${refVal} + (${delta}) = ${fmt(pred, 2)}.`
      });
    },
    // Family 4: Nominal vs Ordinal Encoding Selection (Easy)
    (rng, chapter) => {
      const cases = [
        { feat: "Education Level (High School < Bachelor < Master < PhD)", ans: "Label / Ordinal Encoding", why: "Education levels have an explicit ranked order." },
        { feat: "Customer Rating (Low < Medium < High)", ans: "Label / Ordinal Encoding", why: "Ratings have a clear ordinal sequence." },
        { feat: "T-Shirt Size (Small < Medium < Large < XL)", ans: "Label / Ordinal Encoding", why: "Sizes follow an intrinsic rank order." },
        { feat: "Passenger Sex (Male vs Female)", ans: "One-Hot / Dummy Encoding", why: "Sex is a nominal feature with no numeric order." },
        { feat: "Embarkation Port on Titanic (C, Q, S)", ans: "One-Hot / Dummy Encoding", why: "Port names are nominal categories without order." },
        { feat: "Color (Red, Green, Blue)", ans: "One-Hot / Dummy Encoding", why: "Colors are unordered nominal categories." },
        { feat: "City (St. Louis, Chicago, Dallas, Boston)", ans: "One-Hot / Dummy Encoding", why: "Cities have no intrinsic numerical ranking." }
      ];
      const item = pick(rng, cases);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Following Lecture 05, which encoding method is appropriate for the feature "${item.feat}"?`,
        correct: item.ans,
        distractors: [
          item.ans === "Label / Ordinal Encoding" ? "One-Hot / Dummy Encoding" : "Label / Ordinal Encoding",
          "StandardScaler directly on text strings",
          "PolynomialFeatures(degree=2) directly on text strings"
        ],
        explanation: `${item.why} Therefore, use ${item.ans}.`
      });
    }
  ];

  // ---------- CH 5: Feature Scaling ----------
  const genScaling = [
    // Family 1: Standardization (Z-Score) (Easy)
    (rng, chapter) => {
      const mean = randInt(rng, 10, 250);
      const std = pick(rng, [2, 4, 5, 8, 10, 12, 15, 20, 25]);
      const z = randInt(rng, -6, 6) / 2;
      const x = mean + z * std;
      const dist = numericDistractors(rng, z, [-z, (x - mean) / (std * std), x / std, z + 1], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A feature has training mean μ = ${mean} and standard deviation σ = ${std}. What value does StandardScaler produce for x = ${fmt(x, 2)}?`,
        correct: fmt(z, 2),
        distractors: dist,
        explanation: `StandardScaler computes z = (x - μ) / σ = (${fmt(x, 2)} - ${mean}) / ${std} = ${fmt(z, 2)}.`
      });
    },
    // Family 2: Min-Max Normalization to [0, 1] (Easy/Medium)
    (rng, chapter) => {
      const minV = randInt(rng, 0, 100);
      const span = pick(rng, [10, 20, 25, 40, 50, 80, 100, 200]);
      const maxV = minV + span;
      const step = randInt(rng, 1, 9);
      const x = minV + (span * step) / 10;
      const scaled = (x - minV) / (maxV - minV);
      const dist = numericDistractors(rng, scaled, [1 - scaled, x / maxV, (x - minV) / maxV, scaled + 0.2], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A feature has x_min = ${minV} and x_max = ${maxV}. What is the Min-Max normalized value in [0, 1] for x = ${fmt(x, 2)}?`,
        correct: fmt(scaled, 2),
        distractors: dist,
        explanation: `x' = (x - x_min) / (x_max - x_min) = (${fmt(x, 2)} - ${minV}) / (${maxV} - ${minV}) = ${fmt(scaled, 2)}.`
      });
    },
    // Family 3: Inverse Standardization (Hard)
    (rng, chapter) => {
      const mean = randInt(rng, 20, 200);
      const std = pick(rng, [4, 5, 8, 10, 12, 15, 20, 25]);
      const z = randInt(rng, -5, 5) / 2;
      const x = mean + z * std;
      const dist = numericDistractors(rng, x, [mean - z * std, z * std, mean + z / std, x + std], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A StandardScaler learned training mean μ = ${mean} and std σ = ${std}. If a standardized observation has z = ${fmt(z, 2)}, what was its original raw value x?`,
        correct: fmt(x, 2),
        distractors: dist,
        explanation: `Invert z = (x - μ) / σ to get x = μ + zσ = ${mean} + (${fmt(z, 2)})(${std}) = ${fmt(x, 2)}.`
      });
    },
    // Family 4: Algorithm Scaling Sensitivity Comparison (Medium)
    (rng, chapter) => {
      const needsScaling = ['K-Nearest Neighbors (KNN)', 'Support Vector Machine (SVM)', 'K-Means Clustering', 'Ridge / Lasso Regression', 'Principal Component Analysis (PCA)'];
      const invariant = ['Decision Tree Classifier', 'Random Forest Classifier', 'Bagging with Decision Trees'];
      const askNeeds = rng() < 0.5;
      if (askNeeds) {
        const right = pick(rng, needsScaling);
        const wrong = invariant.slice();
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Which algorithm below REQUIRES feature scaling (StandardScaler or MinMaxScaler) so large-magnitude features like Fare do not dominate?`,
          correct: right,
          distractors: wrong,
          explanation: `${right} relies on distances or weight magnitude penalties and degrades without scaling, unlike tree-based models.`
        });
      } else {
        const right = pick(rng, invariant);
        const wrong = sampleUnique(rng, needsScaling, 3);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Which algorithm below is invariant to feature scaling (does NOT require StandardScaler or MinMaxScaler)?`,
          correct: right,
          distractors: wrong,
          explanation: `${right} splits on single-feature thresholds, so monotonic scaling leaves splits unchanged.`
        });
      }
    }
  ];

  // ---------- CH 6: L1 and L2 regularization ----------
  const genReg = [
    // Family 1: L1 (Lasso) Penalty Calculation (Easy)
    (rng, chapter) => {
      const w = [randInt(rng, -9, 9), randInt(rng, -9, 9), randInt(rng, -9, 9)];
      if (w.every(v => v === 0)) w[0] = 3;
      const alpha = pick(rng, [0.1, 0.2, 0.5, 1, 2, 5]);
      const l1 = w.reduce((s, v) => s + Math.abs(v), 0);
      const l2 = w.reduce((s, v) => s + v * v, 0);
      const pen = alpha * l1;
      const dist = numericDistractors(rng, pen, [alpha * l2, l1, alpha * Math.abs(w.reduce((a, b) => a + b, 0)), pen * 2], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A Lasso (L1) model has slope weights w = [${w.join(', ')}] and regularization strength α = ${alpha}. What is the L1 penalty α Σ|w_j|?`,
        correct: fmt(pen, 2),
        distractors: dist,
        explanation: `Σ|w_j| = ${w.map(v => `|${v}|`).join(' + ')} = ${l1}. Multiplying by α = ${alpha} gives ${fmt(pen, 2)}.`
      });
    },
    // Family 2: L2 (Ridge) Total Regularized Objective (Medium)
    (rng, chapter) => {
      const w = [randInt(rng, -6, 6), randInt(rng, -6, 6), randInt(rng, -6, 6)];
      if (w.every(v => v === 0)) w[1] = -4;
      const rss = randInt(rng, 10, 150);
      const alpha = pick(rng, [0.5, 1, 2, 3, 5]);
      const l2 = w.reduce((s, v) => s + v * v, 0);
      const l1 = w.reduce((s, v) => s + Math.abs(v), 0);
      const total = rss + alpha * l2;
      const dist = numericDistractors(rng, total, [rss + alpha * l1, alpha * l2, rss + l2, rss - alpha * l2], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In Ridge (L2) Regression with RSS = ${rss}, weights w = [${w.join(', ')}], and α = ${alpha}, what is the total Ridge cost RSS + α Σ(w_j²)?`,
        correct: fmt(total, 2),
        distractors: dist,
        explanation: `Σw_j² = ${l2}. Total Ridge cost = ${rss} + ${alpha} × ${l2} = ${fmt(total, 2)}.`
      });
    },
    // Family 3: Lasso (L1) Total Objective & Comparison with Ridge (Hard)
    (rng, chapter) => {
      const w = [randInt(rng, -7, 7), randInt(rng, -7, 7), randInt(rng, -7, 7)];
      if (w.every(v => v === 0)) w[2] = 4;
      const rss = randInt(rng, 15, 140);
      const alpha = pick(rng, [0.5, 1, 2, 4, 5]);
      const l1 = w.reduce((s, v) => s + Math.abs(v), 0);
      const l2 = w.reduce((s, v) => s + v * v, 0);
      const totalL1 = rss + alpha * l1;
      const dist = numericDistractors(rng, totalL1, [rss + alpha * l2, alpha * l1, rss + l1, totalL1 + 5], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For Lasso (L1) Regression with RSS = ${rss}, weights w = [${w.join(', ')}], and α = ${alpha}, compute the total Lasso objective RSS + α Σ|w_j|.`,
        correct: fmt(totalL1, 2),
        distractors: dist,
        explanation: `Σ|w_j| = ${l1}. Total Lasso objective = ${rss} + ${alpha} × ${l1} = ${fmt(totalL1, 2)}.`
      });
    },
    // Family 4: Effect of Changing alpha in Lasso / Ridge (Medium)
    (rng, chapter) => {
      const a1 = pick(rng, [0.001, 0.01, 0.1, 1]);
      const a2 = a1 * pick(rng, [100, 1000, 10000]);
      const inc = rng() < 0.5;
      const model = pick(rng, ["Lasso (L1)", "Ridge (L2)"]);
      const correct = inc
        ? "Stronger shrinkage toward zero: higher bias, lower variance (reduces overfitting)."
        : "Weaker shrinkage (closer to OLS): lower bias, higher variance.";
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In ${model} Regression, you change alpha from ${inc ? a1 : a2} to ${inc ? a2 : a1}. How does this affect model bias and variance?`,
        correct,
        distractors: [
          inc
            ? "Weaker shrinkage (closer to OLS): lower bias, higher variance."
            : "Stronger shrinkage toward zero: higher bias, lower variance (reduces overfitting).",
          "Both bias and variance become zero.",
          "Alpha does not change the learned coefficients."
        ],
        explanation: `Increasing alpha strengthens the penalty (higher bias, lower variance); decreasing alpha weakens it toward unregularized OLS.`
      });
    }
  ];

  // ---------- CH 7: Evaluating Classification model ----------
  const genEvalClass = [
    // Family 1: Confusion Matrix Metrics (Accuracy, Precision, Recall, FPR) (Easy/Medium/Hard)
    (rng, chapter) => {
      const tp = randInt(rng, 10, 95);
      const fp = randInt(rng, 5, 50);
      const fn = randInt(rng, 5, 50);
      const tn = randInt(rng, 20, 130);
      const total = tp + fp + fn + tn;
      const acc = (tp + tn) / total;
      const prec = tp / (tp + fp);
      const rec = tp / (tp + fn);
      const fpr = fp / (fp + tn);
      const choice = pick(rng, [
        { name: "Accuracy", val: acc, diff: "Easy", formula: `(TP + TN) / Total = (${tp} + ${tn}) / ${total}` },
        { name: "Precision", val: prec, diff: "Medium", formula: `TP / (TP + FP) = ${tp} / (${tp} + ${fp})` },
        { name: "Recall (Sensitivity / TPR)", val: rec, diff: "Medium", formula: `TP / (TP + FN) = ${tp} / (${tp} + ${fn})` },
        { name: "False Positive Rate (FPR, ROC x-axis)", val: fpr, diff: "Hard", formula: `FP / (FP + TN) = ${fp} / (${fp} + ${tn})` }
      ]);
      const dist = numericDistractors(rng, choice.val * 100, [
        acc * 100, prec * 100, rec * 100, fpr * 100, (tp / total) * 100
      ], v => `${fmt(v, 1)}%`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: choice.diff,
        text: `A binary classifier produces Confusion Matrix: TP = ${tp}, FP = ${fp}, FN = ${fn}, TN = ${tn}. Calculate its ${choice.name}.`,
        correct: `${fmt(choice.val * 100, 1)}%`,
        distractors: dist,
        explanation: `${choice.name} = ${choice.formula} = ${fmt(choice.val * 100, 1)}%.`
      });
    },
    // Family 2: F1-Score Calculation (Medium)
    (rng, chapter) => {
      const p = randInt(rng, 40, 95) / 100;
      const r = randInt(rng, 30, 95) / 100;
      if (Math.abs(p - r) < 0.08) return null;
      const f1 = (2 * p * r) / (p + r);
      const dist = numericDistractors(rng, f1, [(p + r) / 2, p * r, (p * r) / (p + r), Math.min(p, r)], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A classifier achieves Precision = ${p.toFixed(2)} and Recall = ${r.toFixed(2)}. Compute its F1-Score = 2PR / (P + R).`,
        correct: fmt(f1, 3),
        distractors: dist,
        explanation: `F1 = 2(${p.toFixed(2)})(${r.toFixed(2)}) / (${p.toFixed(2)} + ${r.toFixed(2)}) = ${fmt(f1, 3)}.`
      });
    },
    // Family 3: Imbalanced Dataset Accuracy Trap (Easy)
    (rng, chapter) => {
      const total = randInt(rng, 5, 60) * 200;
      const posPct = pick(rng, [1, 2, 3, 4, 5, 8, 10]);
      const pos = Math.round((total * posPct) / 100);
      const neg = total - pos;
      const maj = 100 - posPct;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `In ${total.toLocaleString()} cases, ${pos.toLocaleString()} (${posPct}%) are positive and ${neg.toLocaleString()} (${maj}%) are negative. If a naive model predicts Negative for every row, what are its Accuracy and Recall?`,
        correct: `Accuracy = ${maj}%, Recall = 0%`,
        distractors: [
          `Accuracy = ${maj}%, Recall = ${maj}%`,
          `Accuracy = ${posPct}%, Recall = 100%`,
          `Accuracy = 50%, Recall = ${posPct}%`
        ],
        explanation: `Predicting all Negative gets ${neg.toLocaleString()}/${total.toLocaleString()} = ${maj}% accuracy, but TP = 0 so Recall = 0%.`
      });
    },
    // Family 4: Threshold Trade-off (Hard)
    (rng, chapter) => {
      const tLow = pick(rng, [0.2, 0.25, 0.3, 0.35]);
      const tHigh = pick(rng, [0.65, 0.7, 0.75, 0.8, 0.85]);
      const raise = rng() < 0.5;
      const correct = raise
        ? "Stricter positive calls: Recall decreases (more FN), while Precision typically increases (fewer FP)."
        : "More positive calls: Recall increases (fewer FN), while Precision typically decreases (more FP).";
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Moving a binary classifier's probability threshold from ${raise ? tLow : tHigh} to ${raise ? tHigh : tLow} generally causes which Precision–Recall trade-off?`,
        correct,
        distractors: [
          raise
            ? "More positive calls: Recall increases (fewer FN), while Precision typically decreases (more FP)."
            : "Stricter positive calls: Recall decreases (more FN), while Precision typically increases (fewer FP).",
          "Both False Positives and False Negatives drop to zero.",
          "Confusion Matrix counts stay completely unchanged."
        ],
        explanation: raise
          ? `Raising threshold to ${tHigh} requires higher confidence to predict Positive, cutting FP (higher Precision) but missing more positives (lower Recall).`
          : `Lowering threshold to ${tLow} flags more positives, catching more true positives (higher Recall) while adding FP (lower Precision).`
      });
    }
  ];

  // ---------- CH 8: Logistic Regression ----------
  const genLogReg = [
    // Family 1: Sigmoid Probability from Linear Score z (Medium)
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
        1 - p, sigmoid(-z * 0.5), Math.min(0.99, Math.max(0.01, p + 0.18)), Math.min(0.99, Math.max(0.01, p - 0.18))
      ], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In Logistic Regression (Lecture 09), the linear score is z = ${b0} ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}x₁ ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2)}x₂. Compute P(y = 1 | x) = 1 / (1 + e⁻ᶻ) when x₁ = ${x1} and x₂ = ${x2}.`,
        correct: fmtFixed(p, 3),
        distractors: dist,
        explanation: `z = ${b0} + (${b1})(${x1}) + (${b2})(${x2}) = ${z}. Applying Sigmoid: 1 / (1 + e^-(${z})) = ${fmtFixed(p, 3)}.`
      });
    },
    // Family 2: Probability <-> Odds Conversion (Easy)
    (rng, chapter) => {
      const p = randInt(rng, 10, 90) / 100;
      const odds = p / (1 - p);
      if (rng() < 0.5) {
        const dist = numericDistractors(rng, odds, [(1 - p) / p, p, 1 - p, odds + 1], v => fmt(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `A Logistic Regression model outputs P(y = 1) = ${p.toFixed(2)}. What are the corresponding odds p / (1 - p)?`,
          correct: fmt(odds, 3),
          distractors: dist,
          explanation: `Odds = ${p.toFixed(2)} / ${(1 - p).toFixed(2)} = ${fmt(odds, 3)}.`
        });
      } else {
        const oVal = randInt(rng, 2, 95) / 10;
        const prob = oVal / (1 + oVal);
        const dist = numericDistractors(rng, prob, [1 - prob, 1 / (1 + oVal), Math.min(0.99, prob + 0.14), Math.max(0.01, prob - 0.14)], v => fmt(v, 3), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `If the predicted odds of survival are ${oVal.toFixed(1)} to 1, what is the predicted probability p = Odds / (1 + Odds)?`,
          correct: fmt(prob, 3),
          distractors: dist,
          explanation: `p = ${oVal.toFixed(1)} / (1 + ${oVal.toFixed(1)}) = ${fmt(prob, 3)}.`
        });
      }
    },
    // Family 3: Binary Cross-Entropy (Log Loss) (Hard)
    (rng, chapter) => {
      const y = pick(rng, [0, 1]);
      const p = randInt(rng, 5, 95) / 100;
      const loss = y === 1 ? -Math.log(p) : -Math.log(1 - p);
      const wrongLoss = y === 1 ? -Math.log(1 - p) : -Math.log(p);
      const dist = numericDistractors(rng, loss, [wrongLoss, (y - p) * (y - p), Math.abs(y - p), loss * 2], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For true binary label y = ${y} and Logistic Regression probability p̂ = ${p.toFixed(2)}, compute the Binary Cross-Entropy (Log Loss) -[y ln(p̂) + (1 - y) ln(1 - p̂)].`,
        correct: fmtFixed(loss, 3),
        distractors: dist,
        explanation: `Log Loss = ${y === 1 ? `-ln(${p.toFixed(2)})` : `-ln(${(1 - p).toFixed(2)})`} = ${fmtFixed(loss, 3)}.`
      });
    },
    // Family 4: Decision Boundary x* where z = 0 (Easy)
    (rng, chapter) => {
      const b1 = pick(rng, [1, 2, 3, 4, 5, -1, -2, -3, -4, -5]);
      const xStar = randInt(rng, -25, 35);
      const b0 = -b1 * xStar;
      const dist = numericDistractors(rng, xStar, [-xStar, b0, xStar + 3, xStar - 2], v => fmt(v, 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A Logistic Regression model has z = ${b0} ${b1 >= 0 ? '+' : '-'} ${Math.abs(b1)}x. At what value of x does P(y = 1) = 0.50 (the decision boundary)?`,
        correct: fmt(xStar, 2),
        distractors: dist,
        explanation: `P(y = 1) = 0.50 when z = 0: ${b0} + (${b1})x = 0 ⇒ x = ${fmt(xStar, 2)}.`
      });
    }
  ];

  // ---------- CH 9: K -nearest neighbour (KNN) Classifier ----------
  const genKNN = [
    // Family 1: Euclidean Distance (Easy)
    (rng, chapter) => {
      const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]];
      const [dx, dy, d] = pick(rng, triples);
      const x1 = randInt(rng, -15, 25);
      const y1 = randInt(rng, -15, 25);
      const sx = rng() < 0.5 ? 1 : -1;
      const sy = rng() < 0.5 ? 1 : -1;
      const x2 = x1 + sx * dx;
      const y2 = y1 + sy * dy;
      const dist = numericDistractors(rng, d, [dx + dy, d * d, Math.abs(dx - dy), d + 2], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `In KNN (Lecture 10 Part 2), what is the Euclidean distance √((x₁-x₂)² + (y₁-y₂)²) between point A(${x1}, ${y1}) and point B(${x2}, ${y2})?`,
        correct: fmt(d, 2),
        distractors: dist,
        explanation: `d = √((${x2}-${x1})² + (${y2}-${y1})²) = √(${dx * dx} + ${dy * dy}) = √${d * d} = ${d}.`
      });
    },
    // Family 2: Manhattan Distance (Medium)
    (rng, chapter) => {
      const x1 = randInt(rng, -15, 20);
      const y1 = randInt(rng, -15, 20);
      const z1 = randInt(rng, -10, 15);
      const x2 = x1 + randInt(rng, -9, 9);
      const y2 = y1 + randInt(rng, -9, 9);
      const z2 = z1 + randInt(rng, -9, 9);
      const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1), dz = Math.abs(z2 - z1);
      if (dx + dy + dz === 0) return null;
      const l1 = dx + dy + dz;
      const l2 = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const dist = numericDistractors(rng, l1, [l2, dx * dx + dy * dy + dz * dz, Math.max(dx, dy, dz), l1 + 3], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Compute the Manhattan (L₁) distance Σ|x_i - y_i| between 3D coordinates P(${x1}, ${y1}, ${z1}) and Q(${x2}, ${y2}, ${z2}) (Lecture 10 Part 2).`,
        correct: fmt(l1, 2),
        distractors: dist,
        explanation: `Manhattan distance = |${x2}-${x1}| + |${y2}-${y1}| + |${z2}-${z1}| = ${dx} + ${dy} + ${dz} = ${l1}.`
      });
    },
    // Family 3: KNN Majority Voting (Medium/Hard)
    (rng, chapter) => {
      const k = pick(rng, [1, 3, 5]);
      const dists = [];
      let cur = randInt(rng, 1, 3);
      for (let i = 0; i < 6; i++) {
        dists.push(cur);
        cur += randInt(rng, 1, 5);
      }
      const labels = dists.map(() => pick(rng, ['Survived (1)', 'Not Survived (0)']));
      const topK = labels.slice(0, k);
      const cnt1 = topK.filter(l => l === 'Survived (1)').length;
      const cnt0 = k - cnt1;
      const win = cnt1 > cnt0 ? 'Survived (1)' : 'Not Survived (0)';
      const lose = win === 'Survived (1)' ? 'Not Survived (0)' : 'Survived (1)';
      const listStr = dists.map((d, i) => `(d=${d}, ${labels[i]})`).join(', ');
      return buildMcq(rng, {
        chapter,
        difficulty: k === 5 ? 'Hard' : 'Medium',
        text: `For a Titanic query passenger, the 6 nearest training neighbors sorted by distance are: ${listStr}. Using KNN with K = ${k}, what class is predicted?`,
        correct: `${win} (${Math.max(cnt1, cnt0)} of ${k} votes)`,
        distractors: [
          `${lose} (${Math.min(cnt1, cnt0)} of ${k} votes)`,
          `Tie — KNN cannot predict when K = ${k}`,
          `Always ${labels[5]} (farthest neighbor)`
        ],
        explanation: `The ${k} closest neighbors have labels [${topK.join(', ')}]: ${Math.max(cnt1, cnt0)} out of ${k} vote for ${win}.`
      });
    },
    // Family 4: Tuning K Bias-Variance Effect (Hard)
    (rng, chapter) => {
      const kSmall = pick(rng, [1, 2, 3]);
      const kBig = randInt(rng, 25, 95);
      const goUp = rng() < 0.5;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `When tuning KNN on a dataset (Lecture 10 Part 3), you change K from ${goUp ? kSmall : kBig} to ${goUp ? kBig : kSmall}. How does the decision boundary change?`,
        correct: goUp
          ? "Boundary becomes smoother (higher bias, lower variance, less sensitive to noise)."
          : "Boundary becomes more complex/jagged (lower bias, higher variance, higher risk of overfitting).",
        distractors: [
          goUp
            ? "Boundary becomes more complex/jagged (lower bias, higher variance, higher risk of overfitting)."
            : "Boundary becomes smoother (higher bias, lower variance, less sensitive to noise).",
          "Decision boundary never changes with K.",
          "Both bias and variance drop to zero."
        ],
        explanation: `Larger K averages more neighbors (smoother boundary, higher bias, lower variance); smaller K fits local points tightly (jagged boundary, higher variance).`
      });
    }
  ];

  // ---------- CH 10: Decision Tree Classifier ----------
  const genTree = [
    // Family 1: Gini Impurity Calculation (Easy)
    (rng, chapter) => {
      const n1 = randInt(rng, 1, 9) * 10;
      const n2 = 100 - n1;
      const p1 = n1 / 100;
      const p2 = n2 / 100;
      const gini = 1 - (p1 * p1 + p2 * p2);
      const scale = randInt(rng, 1, 15);
      const c1 = n1 * scale, c2 = n2 * scale;
      const dist = numericDistractors(rng, gini, [p1 * p1 + p2 * p2, p1 * p2, 1 - Math.max(p1, p2), gini + 0.12], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A Decision Tree node contains ${c1} samples of Class 0 and ${c2} samples of Class 1. What is its Gini Impurity 1 - (p₀² + p₁²)?`,
        correct: fmt(gini, 3),
        distractors: dist,
        explanation: `p₀ = ${p1.toFixed(2)}, p₁ = ${p2.toFixed(2)}. Gini = 1 - (${p1.toFixed(2)}² + ${p2.toFixed(2)}²) = ${fmt(gini, 3)}.`
      });
    },
    // Family 2: Entropy Calculation (Medium)
    (rng, chapter) => {
      const cases = [
        { counts: [50, 50], h: 1.0 },
        { counts: [100, 0], h: 0.0 },
        { counts: [75, 25], h: 0.811 },
        { counts: [80, 20], h: 0.722 },
        { counts: [90, 10], h: 0.469 },
        { counts: [60, 40], h: 0.971 },
        { counts: [25, 25, 25, 25], h: 2.0 }
      ];
      const scale = randInt(rng, 1, 20);
      const c = pick(rng, cases);
      const sc = c.counts.map(v => v * scale);
      const total = sc.reduce((a, b) => a + b, 0);
      const gini = 1 - sc.reduce((s, v) => s + Math.pow(v / total, 2), 0);
      const dist = numericDistractors(rng, c.h, [gini, 1 - c.h, c.h / 2, c.h + 0.25], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A Decision Tree node holds ${total} samples split as [${sc.join(', ')}] across classes. Compute its Entropy H = -Σ p_k log₂(p_k) (Lecture 12).`,
        correct: fmt(c.h, 3),
        distractors: dist,
        explanation: `Class proportions are [${c.counts.map(v => fmt(v / 100, 2)).join(', ')}], giving Entropy H = ${fmt(c.h, 3)}.`
      });
    },
    // Family 3: Information Gain Calculation (Hard)
    (rng, chapter) => {
      const parentI = pick(rng, [0.48, 0.50, 0.42, 0.45, 0.80, 0.92, 1.0]);
      const nL = randInt(rng, 2, 8) * 10;
      const nR = 100 - nL;
      const iL = randInt(rng, 0, Math.floor(parentI * 80)) / 100;
      const iR = randInt(rng, 0, Math.floor(parentI * 80)) / 100;
      const weightedChild = (nL / 100) * iL + (nR / 100) * iR;
      const gain = parentI - weightedChild;
      if (gain <= 0.01) return null;
      const dist = numericDistractors(rng, gain, [weightedChild, parentI - (iL + iR) / 2, parentI - (iL + iR), gain + 0.1], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A parent node (100 samples) has Entropy ${parentI.toFixed(2)}. A split sends ${nL} rows left (Entropy ${iL.toFixed(2)}) and ${nR} rows right (Entropy ${iR.toFixed(2)}). What is the Information Gain (Lecture 12 Part 2)?`,
        correct: fmt(gain, 3),
        distractors: dist,
        explanation: `Info Gain = Parent - Weighted Children = ${parentI.toFixed(2)} - [(${nL}/100)(${iL.toFixed(2)}) + (${nR}/100)(${iR.toFixed(2)})] = ${fmt(gain, 3)}.`
      });
    },
    // Family 4: Max Leaves at max_depth = d (Easy)
    (rng, chapter) => {
      const d = randInt(rng, 2, 10);
      const maxL = Math.pow(2, d);
      const dist = numericDistractors(rng, maxL, [d * 2, Math.pow(2, d - 1), Math.pow(2, d + 1), d * d], v => `${Math.round(v)} leaves`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A binary Decision Tree is limited to max_depth = ${d} (Lecture 12 Part 3). What is the maximum number of leaf nodes it can have?`,
        correct: `${maxL} leaves`,
        distractors: dist,
        explanation: `A binary tree of depth d = ${d} has at most 2^${d} = ${maxL} leaf nodes.`
      });
    }
  ];

  // ---------- CH 11: Voting Classifier ----------
  const genVoting = [
    // Family 1: Hard Voting Majority Prediction (Easy)
    (rng, chapter) => {
      const pool = ['Logistic Regression', 'KNN', 'Decision Tree', 'Random Forest', 'SVM'];
      const chosen = sampleUnique(rng, pool, 5);
      const votes = chosen.map(() => pick(rng, ['Class 1', 'Class 0']));
      const c1 = votes.filter(v => v === 'Class 1').length;
      const c0 = 5 - c1;
      const win = c1 > c0 ? 'Class 1' : 'Class 0';
      const lose = win === 'Class 1' ? 'Class 0' : 'Class 1';
      const str = chosen.map((m, i) => `${m}: ${votes[i]}`).join(', ');
      const sampleId = randInt(rng, 1, 99);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `For passenger #${sampleId}, five classifiers predict: ${str}. Under Hard Voting (Lecture 14), what does the Voting Classifier predict?`,
        correct: `${win} (${Math.max(c1, c0)} of 5 votes)`,
        distractors: [
          `${lose} (${Math.min(c1, c0)} of 5 votes)`,
          `No prediction unless all 5 agree`,
          `Always the first model's label (${votes[0]})`
        ],
        explanation: `Hard voting takes the majority class: ${win} has ${Math.max(c1, c0)} votes vs ${Math.min(c1, c0)} for ${lose}.`
      });
    },
    // Family 2: Soft Voting Average Probability (Medium)
    (rng, chapter) => {
      const p1 = randInt(rng, 10, 95) / 100;
      const p2 = randInt(rng, 10, 95) / 100;
      const p3 = randInt(rng, 10, 95) / 100;
      const avg = (p1 + p2 + p3) / 3;
      const cls = avg >= 0.5 ? 'Class 1' : 'Class 0';
      const dist = numericDistractors(rng, avg, [1 - avg, Math.max(p1, p2, p3), (p1 + p2) / 2, Math.min(0.99, avg + 0.14)], v => `${fmtFixed(v, 3)} (${v >= 0.5 ? 'Class 1' : 'Class 0'})`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Logistic Regression, KNN, and Decision Tree predict P(y = 1) = ${p1.toFixed(2)}, ${p2.toFixed(2)}, and ${p3.toFixed(2)}. Under Soft Voting (threshold 0.50), what are the average probability and predicted class?`,
        correct: `${fmtFixed(avg, 3)} (${cls})`,
        distractors: dist,
        explanation: `Soft voting averages probabilities: (${p1.toFixed(2)} + ${p2.toFixed(2)} + ${p3.toFixed(2)}) / 3 = ${fmtFixed(avg, 3)} → ${cls}.`
      });
    },
    // Family 3: Hard vs Soft Voting Disagreement (Hard)
    (rng, chapter) => {
      const low1 = randInt(rng, 51, 58) / 100;
      const low2 = randInt(rng, 51, 58) / 100;
      const strong0 = randInt(rng, 5, 20) / 100;
      const avg = (low1 + low2 + strong0) / 3;
      if (avg >= 0.49) return null;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Three classifiers output P(y = 1) = [${low1.toFixed(2)}, ${low2.toFixed(2)}, ${strong0.toFixed(2)}]. Compare Hard Voting vs Soft Voting (threshold 0.50):`,
        correct: `Hard Voting → Class 1; Soft Voting → Class 0 (avg P = ${fmtFixed(avg, 3)})`,
        distractors: [
          `Hard Voting → Class 0; Soft Voting → Class 1 (avg P = ${fmtFixed(1 - avg, 3)})`,
          `Hard Voting → Class 1; Soft Voting → Class 1 (avg P = ${fmtFixed(avg, 3)})`,
          `Hard Voting → Class 0; Soft Voting → Class 0 (avg P = ${fmtFixed(avg, 3)})`
        ],
        explanation: `Hard voting sees 2 votes ≥ 0.50 → Class 1. Soft voting averages (${low1.toFixed(2)} + ${low2.toFixed(2)} + ${strong0.toFixed(2)})/3 = ${fmtFixed(avg, 3)} < 0.50 → Class 0.`
      });
    },
    // Family 4: Weighted Soft Voting (Hard)
    (rng, chapter) => {
      const w1 = randInt(rng, 1, 4), w2 = randInt(rng, 1, 4), w3 = randInt(rng, 1, 4);
      const p1 = randInt(rng, 2, 9) / 10, p2 = randInt(rng, 2, 9) / 10, p3 = randInt(rng, 2, 9) / 10;
      const wAvg = (w1 * p1 + w2 * p2 + w3 * p3) / (w1 + w2 + w3);
      const dist = numericDistractors(rng, wAvg, [(p1 + p2 + p3) / 3, 1 - wAvg, (w1 * p1 + w2 * p2 + w3 * p3) / 3, Math.min(0.99, wAvg + 0.12)], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A weighted Soft Voting Classifier uses weights [${w1}, ${w2}, ${w3}] on 3 models predicting P(y = 1) = [${p1.toFixed(1)}, ${p2.toFixed(1)}, ${p3.toFixed(1)}]. What is the weighted average probability?`,
        correct: fmtFixed(wAvg, 3),
        distractors: dist,
        explanation: `Weighted avg = (${w1}×${p1.toFixed(1)} + ${w2}×${p2.toFixed(1)} + ${w3}×${p3.toFixed(1)}) / (${w1}+${w2}+${w3}) = ${fmtFixed(wAvg, 3)}.`
      });
    }
  ];

  // ---------- CH 12: Bootstrap ----------
  const genBootstrap = [
    // Family 1: Expected OOB and In-Bag Counts (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 100, 9500);
      const askOob = rng() < 0.5;
      const ans = Math.round(n * (askOob ? 0.368 : 0.632));
      const dist = numericDistractors(rng, ans, [n - ans, Math.round(n * 0.5), Math.round(n * 0.2), n], v => `~${Math.round(v).toLocaleString()} rows`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `You draw a bootstrap sample of size N = ${n.toLocaleString()} WITH replacement from a ${n.toLocaleString()}-row dataset. Approximately how many original rows are ${askOob ? 'Out-of-Bag (not chosen)' : 'included at least once (in-bag)'}?`,
        correct: `~${ans.toLocaleString()} rows`,
        distractors: dist,
        explanation: askOob
          ? `About 36.8% (1/e) are left out: ${n.toLocaleString()} × 0.368 ≈ ${ans.toLocaleString()} OOB rows.`
          : `About 63.2% (1 - 1/e) appear at least once: ${n.toLocaleString()} × 0.632 ≈ ${ans.toLocaleString()} rows.`
      });
    },
    // Family 2: Exact Small-N OOB Probability (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 3, 25);
      const probOob = Math.pow(1 - 1 / n, n);
      const probIn = 1 - probOob;
      const askOob = rng() < 0.5;
      const ans = askOob ? probOob : probIn;
      const dist = numericDistractors(rng, ans, [askOob ? probIn : probOob, 1 / n, 1 - 1 / n, 0.5], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `For a dataset of size N = ${n}, what is the exact probability that one specific row is ${askOob ? 'NEVER chosen (OOB)' : 'chosen AT LEAST ONCE'} in a bootstrap resample of size ${n}?`,
        correct: fmtFixed(ans, 3),
        distractors: dist,
        explanation: `P(never chosen) = (1 - 1/${n})^${n} = ${fmtFixed(probOob, 3)}; P(at least once) = 1 - ${fmtFixed(probOob, 3)} = ${fmtFixed(probIn, 3)}.`
      });
    },
    // Family 3: Bootstrap Replicate Mean & Standard Error (Medium/Hard)
    (rng, chapter) => {
      const m = randInt(rng, 10, 90);
      const d1 = randInt(rng, 1, 10);
      const d2 = randInt(rng, 1, 10);
      const arr = [m - d1, m + d1, m - d2, m + d2];
      const variance = (2 * d1 * d1 + 2 * d2 * d2) / 3;
      const se = Math.sqrt(variance);
      if (rng() < 0.45) {
        const dist = numericDistractors(rng, m, [m + d1, m - d2, m * 4, se], v => fmt(v, 2), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Four bootstrap resamples yield sample estimates [${arr.join(', ')}]. What is the bootstrap mean estimate?`,
          correct: fmt(m, 2),
          distractors: dist,
          explanation: `Bootstrap mean = (${arr.join(' + ')}) / 4 = ${fmt(m, 2)}.`
        });
      } else {
        const dist = numericDistractors(rng, se, [variance, Math.sqrt((2 * d1 * d1 + 2 * d2 * d2) / 4), se / 2, m], v => fmt(v, 2), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `Four bootstrap resamples produce estimates [${arr.join(', ')}] (mean = ${m}). What is the Bootstrap Standard Error √(Σ(θ*_b - θ̄*)² / (B - 1))?`,
          correct: fmt(se, 2),
          distractors: dist,
          explanation: `Sum of squared deviations = ${2 * d1 * d1 + 2 * d2 * d2}. Dividing by B - 1 = 3 gives variance ${fmt(variance, 2)}, so SE = ${fmt(se, 2)}.`
        });
      }
    },
    // Family 4: Bootstrap Percentile Confidence Interval Bounds (Hard)
    (rng, chapter) => {
      const b = randInt(rng, 4, 80) * 100;
      const conf = pick(rng, [90, 95, 98, 99]);
      const lowPct = (100 - conf) / 2;
      const highPct = 100 - lowPct;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You generate B = ${b.toLocaleString()} bootstrap resamples and sort the resulting estimates. Which percentiles form the ${conf}% Percentile Bootstrap Confidence Interval?`,
        correct: `${fmt(lowPct, 1)}th and ${fmt(highPct, 1)}th percentiles`,
        distractors: [
          `${fmt(100 - conf, 1)}th and ${fmt(conf, 1)}th percentiles`,
          `0th and ${conf}th percentiles`,
          `${fmt(lowPct / 2, 2)}th and ${fmt(100 - lowPct / 2, 2)}th percentiles`
        ],
        explanation: `A two-sided ${conf}% CI puts ${(100 - conf) / 2}% in each tail → ${fmt(lowPct, 1)}th and ${fmt(highPct, 1)}th percentiles.`
      });
    }
  ];

  // ---------- CH 13: Bagging and Random Forest ----------
  const genRF = [
    // Family 1: Random Forest max_features = sqrt(p) vs Bagging = p (Easy)
    (rng, chapter) => {
      const squares = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144];
      const p = pick(rng, squares);
      const isRF = rng() < 0.65;
      const ans = isRF ? Math.round(Math.sqrt(p)) : p;
      const dist = numericDistractors(rng, ans, [isRF ? p : Math.round(Math.sqrt(p)), Math.max(1, Math.round(p / 2)), Math.max(1, Math.round(Math.log2(p))), ans + 2], v => `${Math.round(v)} features`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A classification dataset has p = ${p} features. How many features are considered at each node split under ${isRF ? 'Random Forest (default max_features="sqrt")' : 'standard Bagging (all features)'}?`,
        correct: `${ans} features`,
        distractors: dist,
        explanation: isRF
          ? `Random Forest Classification considers √p = √${p} = ${ans} random features per split to decorrelate trees.`
          : `Standard Bagging considers all p = ${p} features at every split (bootstrapping rows only).`
      });
    },
    // Family 2: Random Forest Majority Vote Across B Trees (Easy/Medium)
    (rng, chapter) => {
      const nTrees = pick(rng, [50, 100, 150, 200, 300, 500]);
      const votes1 = randInt(rng, 10, nTrees - 10);
      if (votes1 === nTrees / 2) return null;
      const votes0 = nTrees - votes1;
      const win = votes1 > votes0 ? 'Survived (1)' : 'Not Survived (0)';
      const prob1 = votes1 / nTrees;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A Random Forest of ${nTrees} trees evaluates a Titanic customer: ${votes1} trees vote "Survived (1)" and ${votes0} vote "Not Survived (0)". What are the predicted class and estimated survival probability?`,
        correct: `${win} (P = ${fmt(prob1 * 100, 1)}%)`,
        distractors: [
          `${votes1 > votes0 ? 'Not Survived (0)' : 'Survived (1)'} (P = ${fmt((1 - prob1) * 100, 1)}%)`,
          `${win} (P = 50.0%)`,
          `${win} (P = 100.0%)`
        ],
        explanation: `Majority vote selects ${win}, and the fraction of trees voting Class 1 is ${votes1}/${nTrees} = ${fmt(prob1 * 100, 1)}%.`
      });
    },
    // Family 3: OOB Sample Count Per Tree in Random Forest (Medium/Hard)
    (rng, chapter) => {
      const n = randInt(rng, 5, 90) * 50;
      const nTrees = pick(rng, [50, 100, 200, 300]);
      const oobPerTree = Math.round(n * 0.368);
      const dist = numericDistractors(rng, oobPerTree, [n - oobPerTree, Math.round(n * 0.5), Math.round(n * 0.2), n], v => `~${Math.round(v).toLocaleString()} rows`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A Random Forest with n_estimators = ${nTrees} is trained on ${n.toLocaleString()} rows with bootstrap=True. Approximately how many Out-of-Bag (OOB) rows are excluded from any single tree?`,
        correct: `~${oobPerTree.toLocaleString()} rows`,
        distractors: dist,
        explanation: `Each bootstrap tree excludes ~36.8% of the ${n.toLocaleString()} training rows: ${n.toLocaleString()} × 0.368 ≈ ${oobPerTree.toLocaleString()} OOB rows.`
      });
    },
    // Family 4: Bagging vs Single Tree Bias-Variance Impact (Medium)
    (rng, chapter) => {
      const nTrees = pick(rng, [50, 100, 200, 500]);
      const maxS = pick(rng, [0.5, 0.7, 0.8, 1.0]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Compared to a single unpruned Decision Tree, training a Bagging ensemble of ${nTrees} trees (max_samples = ${maxS}) primarily accomplishes what?`,
        correct: "Dramatically lowers Variance (overfitting) while keeping Bias roughly similar.",
        distractors: [
          "Dramatically increases Variance so training error becomes 0%.",
          "Converts the model into a linear hyperplane classifier.",
          "Requires StandardScaler before tree splitting."
        ],
        explanation: `Averaging ${nTrees} bootstrap-trained trees smooths out individual tree variance without substantially increasing bias.`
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
      const dist = numericDistractors(rng, width, [1 / norm, norm, 2 * norm, 2 / (norm * norm)], v => fmt(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A linear SVM learns weight vector w = (${sx * w1}, ${sy * w2}). What is the geometric margin width 2 / ||w||?`,
        correct: fmt(width, 3),
        distractors: dist,
        explanation: `||w|| = √((${sx * w1})² + (${sy * w2})²) = ${norm}. Total margin width = 2 / ${norm} = ${fmt(width, 3)}.`
      });
    },
    // Family 2: Hyperplane Decision Score w·x + b (Easy)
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
      const dist = numericDistractors(rng, score, [-score, score - b, w1 * x2 + w2 * x1 + b, score + 2], v => `${fmt(v, 1)} (Class ${v > 0 ? '+1' : '-1'})`);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `An SVM hyperplane has equation f(x) = ${w1}x₁ ${w2 >= 0 ? '+' : '-'} ${Math.abs(w2)}x₂ ${b >= 0 ? '+' : '-'} ${Math.abs(b)}. What are f(x) and the predicted class for x = (${x1}, ${x2})?`,
        correct: `${fmt(score, 1)} (Class ${cls})`,
        distractors: dist,
        explanation: `f(${x1}, ${x2}) = (${w1})(${x1}) + (${w2})(${x2}) + (${b}) = ${score} → Class ${cls}.`
      });
    },
    // Family 3: RBF Kernel Similarity exp(-gamma * ||x - x'||^2) (Hard)
    (rng, chapter) => {
      const dx = randInt(rng, 0, 3);
      const dy = randInt(rng, 0, 3);
      const sqDist = dx * dx + dy * dy;
      const gamma = pick(rng, [0.1, 0.25, 0.5, 1.0, 2.0]);
      const kVal = Math.exp(-gamma * sqDist);
      const dist = numericDistractors(rng, kVal, [Math.exp(-gamma * Math.sqrt(sqDist)), 1 - kVal, Math.exp(-sqDist), Math.min(1, kVal + 0.18)], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `In an RBF Kernel SVM (Lecture 18), two points have squared distance ||x - x'||² = ${sqDist} and γ = ${gamma}. Compute K(x, x') = exp(-γ ||x - x'||²).`,
        correct: fmtFixed(kVal, 3),
        distractors: dist,
        explanation: `K(x, x') = exp(-${gamma} × ${sqDist}) = ${fmtFixed(kVal, 3)}.`
      });
    },
    // Family 4: OVO (One-vs-One) Multiclass SVM Pair Count (Medium — directly from OVO.svm.mp4!)
    (rng, chapter) => {
      const k = randInt(rng, 3, 25);
      const ovo = (k * (k - 1)) / 2;
      const dist = numericDistractors(rng, ovo, [k, k * k, k * (k - 1), ovo + k], v => `${Math.round(v)} binary SVMs`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Using One-vs-One (OVO) Multiclass SVM (from the OVO SVM lecture) on a dataset with K = ${k} distinct classes, how many binary SVM classifiers are trained?`,
        correct: `${ovo} binary SVMs`,
        distractors: dist,
        explanation: `One-vs-One trains one binary classifier for every pair of classes: K(K - 1)/2 = ${k}(${k - 1})/2 = ${ovo} binary SVMs.`
      });
    }
  ];

  // ---------- CH 15: Cross Validation ----------
  const genCV = [
    // Family 1: K-Fold Split Sizes (Easy)
    (rng, chapter) => {
      const k = pick(rng, [3, 4, 5, 8, 10]);
      const foldSize = randInt(rng, 2, 70) * 10;
      const n = k * foldSize;
      const trainSize = n - foldSize;
      const askTrain = rng() < 0.6;
      const ans = askTrain ? trainSize : foldSize;
      const dist = numericDistractors(rng, ans, [askTrain ? foldSize : trainSize, n, Math.round(n / 2), trainSize - foldSize], v => `${Math.round(v).toLocaleString()} samples`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `In ${k}-Fold Cross-Validation (Lecture 21) on ${n.toLocaleString()} samples, how many samples are used for ${askTrain ? 'training' : 'validation'} in each fold?`,
        correct: `${ans.toLocaleString()} samples`,
        distractors: dist,
        explanation: `Each fold holds ${n.toLocaleString()}/${k} = ${foldSize.toLocaleString()} validation samples and ${trainSize.toLocaleString()} training samples.`
      });
    },
    // Family 2: GridSearchCV Total Model Fits (Medium/Hard — directly from Lec-22 !)
    (rng, chapter) => {
      const g1 = randInt(rng, 2, 6);
      const g2 = randInt(rng, 2, 5);
      const g3 = randInt(rng, 1, 4);
      const k = pick(rng, [3, 5, 10]);
      const combos = g1 * g2 * g3;
      const cvFits = combos * k;
      const includeRefit = rng() < 0.5;
      const total = includeRefit ? cvFits + 1 : cvFits;
      const dist = numericDistractors(rng, total, [includeRefit ? cvFits : cvFits + 1, combos, (g1 + g2 + g3) * k, cvFits + k], v => `${Math.round(v).toLocaleString()} fits`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: includeRefit ? 'Hard' : 'Medium',
        text: `A GridSearchCV (Lecture 22) searches a parameter grid with ${g1} × ${g2} × ${g3} candidate combinations using ${k}-fold CV. How many total model fits run ${includeRefit ? '(including the final refit of best_estimator_ on the full training set)' : '(during CV evaluation, before the final refit)'}?`,
        correct: `${total.toLocaleString()} fits`,
        distractors: dist,
        explanation: `${g1} × ${g2} × ${g3} = ${combos} parameter combinations × ${k} folds = ${cvFits} CV fits${includeRefit ? ` + 1 final refit = ${total}` : ''}.`
      });
    },
    // Family 3: Computing Mean CV Accuracy Across K Folds (Easy/Medium)
    (rng, chapter) => {
      const s = [
        randInt(rng, 72, 96),
        randInt(rng, 72, 96),
        randInt(rng, 72, 96),
        randInt(rng, 72, 96),
        randInt(rng, 72, 96)
      ];
      const mean = s.reduce((a, b) => a + b, 0) / 5;
      const dist = numericDistractors(rng, mean, [Math.max(...s), Math.min(...s), (s[0] + s[4]) / 2, mean + 4], v => `${fmt(v, 1)}%`, false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A 5-Fold Cross-Validation run produces fold accuracies [${s.map(v => v + '%').join(', ')}]. What is the overall mean CV accuracy?`,
        correct: `${fmt(mean, 1)}%`,
        distractors: dist,
        explanation: `Mean CV score = (${s.join(' + ')}) / 5 = ${fmt(mean, 1)}%.`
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
        text: `PCA on 5 features yields explained variance ratios [${arr.map(v => v + '%').join(', ')}]. What is the minimum number of principal components needed to retain at least ${target}% of total variance?`,
        correct: `${kNeed} components`,
        distractors: dist,
        explanation: `Cumulative variance reaches ${cum}% (≥ ${target}%) at ${kNeed} component(s).`
      });
    },
    // Family 2: PCA Output Matrix Shape & Dimension Reduction (Medium/Hard)
    (rng, chapter) => {
      const n = randInt(rng, 5, 60) * 100;
      const d = randInt(rng, 12, 80);
      const k = randInt(rng, 2, Math.min(10, d - 3));
      const askDropped = rng() < 0.45;
      if (!askDropped) {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `An unlabeled feature matrix X has shape (${n}, ${d}). After applying PCA to reduce dimensionality to k = ${k} principal components, what is the transformed shape?`,
          correct: `(${n}, ${k})`,
          distractors: [`(${k}, ${d})`, `(${d}, ${k})`, `(${n}, ${d - k})`],
          explanation: `PCA keeps all ${n} observations while projecting from ${d} original features down to ${k} principal components: (${n}, ${k}).`
        });
      } else {
        const pctSaved = ((d - k) / d) * 100;
        const dist = numericDistractors(rng, pctSaved, [(k / d) * 100, d - k, Math.min(99, pctSaved + 12), Math.max(1, pctSaved - 15)], v => `${fmt(v, 1)}%`, false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `PCA reduces an unlabeled dataset from ${d} features down to ${k} principal components. By what percentage was the feature dimensionality reduced?`,
          correct: `${fmt(pctSaved, 1)}%`,
          distractors: dist,
          explanation: `Dimensionality reduction = (${d} - ${k}) / ${d} × 100% = ${fmt(pctSaved, 1)}%.`
        });
      }
    },
    // Family 3: Supervised vs Unsupervised Task Classification (Easy)
    (rng, chapter) => {
      const tasks = [
        { desc: "grouping unlabeled shoppers into customer segments by purchase history", ans: "Unsupervised — Clustering" },
        { desc: "compressing 40 unlabeled sensor features into 3 principal components", ans: "Unsupervised — Dimensionality Reduction (PCA)" },
        { desc: "finding frequently co-purchased products in unlabeled store receipts", ans: "Unsupervised — Association Patterns" },
        { desc: "predicting Titanic survival from labeled Yes/No records", ans: "Supervised — Classification (NOT Unsupervised)" },
        { desc: "predicting continuous house prices from labeled sales data", ans: "Supervised — Regression (NOT Unsupervised)" }
      ];
      const item = pick(rng, tasks);
      const n = randInt(rng, 2, 95) * 100;
      const opts = tasks.map(t => t.ans);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `With ${n.toLocaleString()} records, how is "${item.desc}" categorized in Lecture 23?`,
        correct: item.ans,
        distractors: sampleUnique(rng, opts.filter(o => o !== item.ans), 3),
        explanation: `${item.desc} corresponds to ${item.ans}.`
      });
    }
  ];

  // ---------- CH 17: K mean Clustering ----------
  const genKMeans = [
    // Family 1: Centroid Update Mean Calculation (Easy)
    (rng, chapter) => {
      const cx = randInt(rng, -8, 15);
      const cy = randInt(rng, -8, 15);
      const dx1 = randInt(rng, 1, 6), dy1 = randInt(rng, 1, 6);
      const dx2 = randInt(rng, 1, 5), dy2 = randInt(rng, 1, 5);
      const pts = [[cx - dx1, cy - dy1], [cx + dx1, cy + dy1], [cx - dx2, cy + dy2], [cx + dx2, cy - dy2]];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `In K-Means (Lecture 24), Cluster 1 contains 4 points: ${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}. What is the updated centroid (x̄, ȳ)?`,
        correct: `(${cx}, ${cy})`,
        distractors: [
          `(${cx + 1}, ${cy - 1})`,
          `(${cx * 4}, ${cy * 4})`,
          `(${cy}, ${cx === cy ? cy + 2 : cx})`
        ],
        explanation: `Mean of x-coordinates = ${cx}; mean of y-coordinates = ${cy}. Updated centroid is (${cx}, ${cy}).`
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
        text: `K-Means centroids are C₁(${c1[0]}, ${c1[1]}), C₂(${c2[0]}, ${c2[1]}), and C₃(${c3[0]}, ${c3[1]}). To which cluster is point P(${p[0]}, ${p[1]}) assigned?`,
        correct: `${win} (squared distance = ${minD})`,
        distractors: [
          win === 'Cluster 1' ? `Cluster 2 (squared distance = ${d2})` : `Cluster 1 (squared distance = ${d1})`,
          win === 'Cluster 3' ? `Cluster 2 (squared distance = ${d2})` : `Cluster 3 (squared distance = ${d3})`,
          `Average of all 3 clusters`
        ],
        explanation: `Squared Euclidean distances: d²(P,C₁)=${d1}, d²(P,C₂)=${d2}, d²(P,C₃)=${d3}. Minimum is ${minD} → ${win}.`
      });
    },
    // Family 3: Inertia / WCSS Calculation (Hard)
    (rng, chapter) => {
      const cx = randInt(rng, 2, 14), cy = randInt(rng, 2, 14);
      const dx1 = randInt(rng, 1, 5), dy1 = randInt(rng, 1, 5);
      const dx2 = randInt(rng, 1, 4), dy2 = randInt(rng, 1, 4);
      const pts = [[cx - dx1, cy - dy1], [cx + dx1, cy + dy1], [cx - dx2, cy + dy2], [cx + dx2, cy - dy2]];
      const wcss = 2 * (dx1 * dx1 + dy1 * dy1) + 2 * (dx2 * dx2 + dy2 * dy2);
      const dist = numericDistractors(rng, wcss, [wcss / 4, wcss / 2, Math.sqrt(wcss), wcss + 8], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A K-Means cluster has centroid (${cx}, ${cy}) and 4 points: ${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}. Compute this cluster's Within-Cluster Sum of Squares (Inertia / WCSS).`,
        correct: fmt(wcss, 2),
        distractors: dist,
        explanation: `WCSS = Σ||x_i - μ||² = 2(${dx1}² + ${dy1}²) + 2(${dx2}² + ${dy2}²) = ${wcss}.`
      });
    },
    // Family 4: Elbow Method & Inertia Monotonicity (Easy/Medium)
    (rng, chapter) => {
      const n = randInt(rng, 50, 900);
      if (rng() < 0.5) {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `If you fit K-Means with K = ${n} clusters on ${n} distinct observations, what is the total inertia (WCSS)?`,
          correct: `0 (each point is its own centroid)`,
          distractors: [`${n}`, `Maximum possible variance`, `Undefined`],
          explanation: `When K = N = ${n}, every point sits on its own centroid at distance 0, so WCSS = 0 — which is why we look for an 'elbow' rather than minimum WCSS.`
        });
      } else {
        const k1 = randInt(rng, 2, 5);
        const k2 = k1 + randInt(rng, 2, 7);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `On ${n} distinct data points, how does optimal K-Means inertia (WCSS) change when increasing K from ${k1} to ${k2} in an Elbow plot?`,
          correct: `Inertia decreases (or stays equal): WCSS(K=${k2}) ≤ WCSS(K=${k1}).`,
          distractors: [
            `Inertia increases strictly because more clusters add distance.`,
            `Inertia stays identical for every value of K.`,
            `Inertia always becomes negative when K > ${k1}.`
          ],
          explanation: `Adding more centroids allows points to be assigned closer to a center, so optimal WCSS monotonically decreases with K.`
        });
      }
    }
  ];

  // Register all 17 chapters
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

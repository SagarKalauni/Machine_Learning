// Course Lecture Resources (PDFs, Jupyter Notebooks & Real Notebook Code from DSCI 35600)
// Unified Video Access Passcode: Done

(function (global) {
  'use strict';

  const VIDEO_STORAGE_KEY = 'ml_unlocked_videos';
  const VIDEO_PASSCODE = 'DONE';
  const RESOURCE_DATA = {
  "started.html": {
    "0": {
      "pdf": [
        "materials/pdfs/intro_jupyter.pdf",
        "Introduction to Jupyter Notebook (PDF)"
      ],
      "nb": null,
      "sim": null,
      "code": ""
    },
    "1": {
      "pdf": [
        "materials/pdfs/installing_anaconda.pdf",
        "Installing Anaconda Guide (PDF)"
      ],
      "nb": null,
      "sim": null,
      "code": ""
    },
    "2": {
      "pdf": [
        "materials/pdfs/lec02_supervised_learning.pdf",
        "Overview of Supervised Learning (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec01_intro_ml.ipynb",
        "01 - Introduction to ML.ipynb"
      ],
      "sim": null,
      "code": ""
    },
    "3": {
      "pdf": null,
      "nb": null,
      "sim": [
        "https://sagarkalauni.github.io/notebook-converter/",
        "Open Notebook-to-PDF Converter"
      ],
      "code": ""
    }
  },
  "pythonbasic.html": {
    "0": {
      "pdf": null,
      "nb": [
        "materials/notebooks/py01_arithmetic_variables_lists.ipynb",
        "01 - Arithmetic, Variables & Lists.ipynb"
      ],
      "sim": null,
      "code": "x = 3\ny = 4\n\nv1 = x + y\nprint('Sum:', v1)\n\nv2 = x - y\nprint('Difference:', v2)\n\nv3 = x * y\nprint('Product:', v3)\n\nv4 = x / y\nprint('Ratio:', v4)\n\nv5 = x ** y\nprint('Power:', v5)\n\nvar1 = 3.14159\nthis_is_a_valid_name = 2.71828\nt0tally_val1d = 1.414\n\nx = 4\npi = 3.14159\n\nprint(type(x))\nprint(type(pi))\n\nmy_string = \"Hello World\"\nprint(my_string)\nprint(type(my_string))\n\nprint('blah' * 3)\n\nprint('foo' + ' ' + 'bar')\n\nprint('foo\\n\\t' + 'bar')"
    },
    "1": {
      "pdf": null,
      "nb": [
        "materials/notebooks/py02_conditionals_loops.ipynb",
        "02 - Conditional Statements & Loops.ipynb"
      ],
      "sim": null,
      "code": "x = 15\n\nif x < 10:\n    print('Low')\nelif x < 20:\n    print('Medium')\nelse:\n    print('High')\n\nfor i in range(3,10):\n    print(\"The square of\", i, \"is\", i**2, \".\")\n    #print(\"The square of \" + str(i) + \" is \" + str(i**2) + \".\")\n\nlist_a = [4, 7, 3, 2]\nlist_b = [2, 1, 6, 3]\nlist_sum = []\n\nprint( list_a[0] )\n\nfor i in range(0, len(list_a)):\n    list_sum.append(list_a[i] + list_b[i])\n    \n    \nprint(list_sum)\n\nlist_a_squared = []\nfor element in list_a:\n    list_a_squared.append(element**2)\n    print(list_a_squared)\n    \nprint(list_a_squared)\n\nrng = range(2,8)\nprint(rng)\nprint(type(rng))"
    },
    "2": {
      "pdf": null,
      "nb": [
        "materials/notebooks/py03_functions_classes.ipynb",
        "03 - Functions & Classes.ipynb"
      ],
      "sim": null,
      "code": "def add(x, y):\n    return x + y\n\nprint(add(7,56))\n\ndef sum_power(arglist, exp=1):\n    total = 0\n    for i in range(0, len(arglist)):\n        total += arglist[i]**exp\n        \n    return total\n\nmy_list = [4,2,1]\n\n\nprint(sum_power(my_list))      #  default:    exp=1,  so  4^1 +2^1 +1^1 = 7\nprint(sum_power(my_list, 2))   #  exp=2,   so 4^2+2^2+1^2 = 21\nprint(sum_power(my_list, 3))   #  etc. \nprint(sum_power(my_list, 7))\n\ndef factorial(n):\n    if n == 1:\n        return 1\n    else: \n        return n * factorial(n - 1)"
    },
    "3": {
      "pdf": null,
      "nb": [
        "materials/notebooks/py04_numpy.ipynb",
        "04 - NumPy Tutorial.ipynb"
      ],
      "sim": null,
      "code": "import math\n\nprint(math.sqrt(16))\nprint(math.factorial(10))\nprint(math.pi)\n\nimport math as mt\n\nprint(mt.sqrt(25))\n\nimport numpy as np"
    },
    "4": {
      "pdf": null,
      "nb": [
        "materials/notebooks/py05_matplotlib.ipynb",
        "05 - Matplotlib Tutorial.ipynb"
      ],
      "sim": null,
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\n#plotting a cubic polynomial\nx = np.linspace(0,5,50)\ny = x**3 - 7 * x**2 + 14 * x\nplt.plot(x,y)\n\nplt.title(\"A Cubic Polynomial\")\nplt.show()\n\n#plotting two functions on the same graph\nx = np.linspace(0,2*3.14159,50)\ny1 = np.sin(x)\ny2 = np.cos(x)\n\nplt.xlabel(\"x\")\nplt.ylabel(\"y\")\n\nplt.plot(x,y1, label='sin(x)')\nplt.plot(x,y2, label='cos(x)')\nplt.legend()\nplt.show()\n\n#ep is a vector of 100 random values with mu=0 and stddev=1.\nep = np.random.normal(0,1,100)\n#x is a vector of cummulative sums of values in ep\nx = np.cumsum(ep)\n\nplt.plot(x)\nplt.title(\"cummulative sum of random numbers with mu=0, stddev=1\")\nplt.show()\n\nx = np.linspace(0,5,50)\ny = np.random.normal(0,2,50)\n\nplt.plot(x,y)\nplt.title(\"50 random values from normal distribution with mu=0 and stddev=2\")\nplt.show()"
    },
    "5": {
      "pdf": null,
      "nb": [
        "materials/notebooks/py06_pandas.ipynb",
        "06 - Pandas Tutorial.ipynb"
      ],
      "sim": null,
      "code": "import numpy as np\nimport pandas as pd\n\nstates = pd.read_csv('state_data.csv')\nstates.head()\n\nstates.set_index('Abbv', inplace=True)\nstates.head()\n\nstates.index.name = None\nstates.head()\n\n# Population of Missouri\nprint(states.loc['MO','Pop'])\nprint(states.iloc[24,2])"
    }
  },
  "machinelearning.html": {
    "0": {
      "pdf": [
        "materials/pdfs/lec02_supervised_learning.pdf",
        "Supervised Learning Overview (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec01_intro_ml.ipynb",
        "01 - Introduction to ML.ipynb"
      ],
      "sim": null,
      "code": ""
    },
    "1": {
      "pdf": [
        "materials/pdfs/lec02_supervised_learning.pdf",
        "Bias-Variance & Splitting Notes (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec02_supervised_learning.ipynb",
        "02 - Overview of Supervised Learning.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/split/",
        "Train/Test Split Simulator"
      ],
      "code": "import numpy as np               # Numpy is used for performing vectorized operations.\nimport pandas as pd              # Pandas is used for data manipulation.\nimport matplotlib.pyplot as plt  # Matplotlib is used for plotting.\n\niris = pd.read_csv('data/iris_mod.txt', sep='\\t')\nprint(  iris.head(4)  )\nprint (\"how many rows in IRIS? \", len(iris) )\n\nimport seaborn as sns\nimport warnings\nwarnings.filterwarnings(\"ignore\")\n\n%matplotlib inline\nsns.pairplot(iris, hue=\"species\")\nplt.show()\n\n#we are using PANDA's    .iloc()  function\nX = iris.iloc[:, :4].values\ny = iris.iloc[ : ,4].values\n\nprint(type(X))\nprint(type(y))\n\nprint(\"Shape of X:\", X.shape)\nprint(\"Shape of y:\", y.shape)\n\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_holdout, y_train, y_holdout = train_test_split(X, y, test_size = 0.20, random_state=1)\nX_val, X_test, y_val, y_test = train_test_split(X_holdout, y_holdout, test_size = 0.50, random_state=1)\n\nprint('Training features:  ', X_train.shape)\nprint('Validation features:', X_val.shape)\nprint('Testing features:   ', X_test.shape)\nprint()\nprint('Training labels:    ', y_train.shape)\nprint('Validation labels:  ', y_val.shape)\nprint('Testing labels:     ', y_test.shape)"
    },
    "2": {
      "pdf": [
        "materials/pdfs/lec10_knn_classifier.pdf",
        "KNN Classifier Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec10_knn_classifier.ipynb",
        "10 - KNN Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/knn/",
        "Interactive KNN Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n#make sure that you copy ClassificationPlotter from Files/Lectures \nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(391)\n\n#save (in X) 24 random numbers from interval [0,10]\n# reshape X as a 12-by-2 array\nX = np.random.uniform(0,10,24).reshape(12,2)\nprint(X)\n#so now X contains coordinates of 12 random points in a 10-by-10 square\n\n# save (in y) 6 RED and 6 BLUE values\ny = np.array(['red']*6 + ['blue']*6)\nprint(y)\n\nxticks = np.linspace(0, 10, 100)\nyticks = np.linspace(0, 10, 100)\n#np.meshgrids creates points with xticks as x-coordinates\n#and yticks as y-coordinates.  Both xgrid and ygrid are  100-by-100 arrays\nxgrid, ygrid = np.meshgrid(xticks, yticks)\nprint(xgrid.shape)\n#for every point in the GRID created above we compute its distance to a point (4,6)\n#and store it in Z.  Of course, Z is also 100-by-100\nZ = ((xgrid - 6)**2 + (ygrid - 4)**2)**0.5\nprint(Z.shape)\n\n\nplt.close()\nplt.rcParams[\"figure.figsize\"] = [6,6]\nplt.scatter(X[:5,0],X[:5,1], c='r')\nplt.scatter(X[5:,0],X[5:,1], c='b')\nplt.scatter([6],[4], c='k', marker='X', s=300)\n#plt.contouor plots the points in the GRID for which Z=Constant\n#the Constant is computed by taking  Constant = MinZ + i*(MaxZ - MinZ)/12\nplt.contour(xgrid, ygrid, Z, levels=12)\nplt.show()"
    }
  },
  "machinelerningwithlecture.html": {
    "0": {
      "pdf": null,
      "nb": [
        "materials/notebooks/lec01_intro_ml.ipynb",
        "01 - Introduction to ML.ipynb"
      ],
      "sim": null,
      "code": ""
    },
    "1": {
      "pdf": [
        "materials/pdfs/lec02_supervised_learning.pdf",
        "Lec-02 Supervised Learning Report (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec02_supervised_learning.ipynb",
        "02 - Supervised Learning.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/split/",
        "Train/Test Split Simulator"
      ],
      "code": "import numpy as np               # Numpy is used for performing vectorized operations.\nimport pandas as pd              # Pandas is used for data manipulation.\nimport matplotlib.pyplot as plt  # Matplotlib is used for plotting.\n\niris = pd.read_csv('data/iris_mod.txt', sep='\\t')\nprint(  iris.head(4)  )\nprint (\"how many rows in IRIS? \", len(iris) )\n\nimport seaborn as sns\nimport warnings\nwarnings.filterwarnings(\"ignore\")\n\n%matplotlib inline\nsns.pairplot(iris, hue=\"species\")\nplt.show()\n\n#we are using PANDA's    .iloc()  function\nX = iris.iloc[:, :4].values\ny = iris.iloc[ : ,4].values\n\nprint(type(X))\nprint(type(y))\n\nprint(\"Shape of X:\", X.shape)\nprint(\"Shape of y:\", y.shape)\n\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_holdout, y_train, y_holdout = train_test_split(X, y, test_size = 0.20, random_state=1)\nX_val, X_test, y_val, y_test = train_test_split(X_holdout, y_holdout, test_size = 0.50, random_state=1)\n\nprint('Training features:  ', X_train.shape)\nprint('Validation features:', X_val.shape)\nprint('Testing features:   ', X_test.shape)\nprint()\nprint('Training labels:    ', y_train.shape)\nprint('Validation labels:  ', y_val.shape)\nprint('Testing labels:     ', y_test.shape)"
    },
    "2": {
      "pdf": [
        "materials/pdfs/lec03_linear_regression.pdf",
        "Lec-03 Linear Regression Report (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec03_linear_regression.ipynb",
        "03 - Linear Regression.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/linear-regression/",
        "Linear Regression Simulator"
      ],
      "code": "# Generate Data\nnp.random.seed(167)  # setting the seed, so that the output generation is same\nx = np.random.uniform(low=0, high=10, size=12)  # we took our x values from unifrom distribution\nx.sort()\ny = 5 + 1.4 * x # crossponding to those x values, we generate th y values\n\nplt.scatter(x, y)\n\n# below is the generated plot in which data x and y follows the linear trend. Actually it is a ideal data, we won't be getting this kind of data in\n# real world\n\n# Let's try to make a dataset which is actually more close to what we will see in the real world.\n# Generate Data\nnp.random.seed(167)\nx = np.random.uniform(low=0, high=10, size=12) # Same, we are generating x values from the uniform distribution\nx.sort()\n\ny = 5 + 1.4 * x + np.random.normal(loc=0, scale=2.5, size=12) # now our y values does follows the linear trend but data point comes with random noice\nprint ( pd.DataFrame( {'x':x,  'y':y}))\n\n\n# The features (that is the data in x)  need to be stored in a 2D array or DataFrame\nX = x.reshape(12,1)\nprint(X.shape)\nprint(y.shape)\n\n# Lets see the data we generated\nplt.scatter(x, y)\n# The data seems to have linear relationship between the x and y variable. When we say linear, we are not saying all the data points\n# are in the stright line, We are simply saying the data does follow the linear trend."
    },
    "3": {
      "pdf": [
        "materials/pdfs/lec04_polynomial_regression.pdf",
        "Lec-04 Polynomial Regression Report (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec04_polynomial_regression.ipynb",
        "04 - Polynomial Regression.ipynb"
      ],
      "sim": null,
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nimport warnings    # Python and its libraries are updated frequently. \n#Sometimes these updates generate warning messages that are not important for learning or for the correctness of the code.\nwarnings.filterwarnings(\"ignore\")\n\nnp.random.seed(7)\nn = 100\nx = np.random.uniform(-4, 4, n) #generating random x-values from interval {-4,4]}\nX = x.reshape(-1,1)  #transposing x and saving it in X\n#what does -1 mean in .reshape(-1, 1)  ??\n#recall from NumPY that x.reshape(-1, 1)  means to reshape to have 1 column and as many rows as needed\n\n#generating y-values from polynomial of degree 7 (plus a little random noise)\ny =  0.3 + 0.05 * x + 0.001 * x**7 +  np.random.normal(0, 1.0, n)\n\n# plot the data \nplt.close()\nplt.scatter(x,y)\nplt.show()\n\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=1)\nprint(X_train.shape)\nprint(X_val.shape)\n\nfrom sklearn.linear_model import LinearRegression\n\nmod1 = LinearRegression()  #this model uses polynomial of degree 1\n# y = b0 + b1*x\nmod1.fit(X_train, y_train)\n\nprint('Training r_Squared:', mod1.score(X_train, y_train))\nprint('Validation r_Squared: ', mod1.score(X_val, y_val))"
    },
    "4": {
      "pdf": [
        "materials/pdfs/lec05_encoding_categorical.pdf",
        "Lec-05 Encoding Categorical Report (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec05_encoding_categorical.ipynb",
        "05 - Encoding Categorical Variables.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/one-hot-encoding/",
        "One-Hot Encoding Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nimport warnings    # Python and its libraries are updated frequently. \n#Sometimes these updates generate warning messages that are not important for learning or for the correctness of the code.\nwarnings.filterwarnings(\"ignore\")\n\nsalaries = pd.read_csv('data/Salaries.txt', sep='\\t')\nsalaries.head(300)\n\nX_num = salaries.iloc[:,[2,3]].values\nX_cat = salaries.iloc[:,[0,1,4]].values\ny = salaries.iloc[:,-1]\n\nprint(X_num.shape)\nprint(X_num[0])\nprint(X_cat.shape)\nprint(y.shape)\n\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_holdout, y_train, y_holdout = train_test_split(X_num, y, test_size=0.4, random_state=1)\nX_val, X_test, y_val, y_test = train_test_split(X_holdout, y_holdout, test_size=0.5, random_state=1)\n\nfrom sklearn.linear_model import LinearRegression\n\nmod1 = LinearRegression()\nmod1.fit(X_train, y_train)\n\nprint('Training r-Squared:  ', mod1.score(X_train, y_train))\nprint('Validation r-Squared:', mod1.score(X_val, y_val))"
    },
    "5": {
      "pdf": null,
      "nb": [
        "materials/notebooks/lec06_feature_scaling.ipynb",
        "06 - Feature Scaling.ipynb"
      ],
      "sim": null,
      "code": "import numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.read_csv('data/BostonHousingV2.txt', sep='\\t')\n\ndf = df.iloc[:, [5, 6, 11, 12, 16]] # subset of the dataset with only following columns as the index\ndf.head(n=10)\n\nX = df.iloc[:, 1:].values  # extracting explonatory features\ny = df.iloc[:,0].values   # extracting response features\n\nprint(X.shape)\nprint(y.shape)\n\nX_train, X_holdout, y_train, y_holdout = train_test_split(X, y, test_size=0.4, random_state=9)\nX_val, X_test, y_val, y_test = train_test_split(X_holdout, y_holdout, test_size=0.5, random_state=9)\nprint(X_train.shape)"
    },
    "6": {
      "pdf": [
        "materials/pdfs/lec07_l1_l2_regularization.pdf",
        "Lec-07 L1 vs L2 Regularization Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec07_l1_l2_regularization.ipynb",
        "07 - L1 & L2 Regularization.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/Regularization/",
        "L1 vs L2 Regularization Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nimport warnings    # Python and its libraries are updated frequently. \n#Sometimes these updates generate warning messages that are not important for learning or for the correctness of the code.\nwarnings.filterwarnings(\"ignore\")\n\nnp.random.seed(1)\nn = 40\nx = np.random.uniform(-4, 4, n)\nX = x.reshape(-1,1)\ny = 0.3 + 0.05 * x + 0.001 * x**7  + np.random.normal(0, 2,  n)\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.4, random_state=1)\nprint('X_train shape:', X_train.shape)\nprint('X_test shape: ', X_val.shape)\n\nplt.close()\nplt.scatter(X_train.reshape(-1,), y_train)\nplt.scatter(X_val.reshape(-1,), y_val, c='r')\nplt.show()\n\nfrom sklearn.preprocessing import PolynomialFeatures"
    },
    "7": {
      "pdf": [
        "materials/pdfs/lec07_l1_l2_regularization.pdf",
        "Lec-07 L1 vs L2 Regularization Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec07_l1_l2_regularization.ipynb",
        "07 - L1 & L2 Regularization.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/Regularization/",
        "L1 vs L2 Regularization Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nimport warnings    # Python and its libraries are updated frequently. \n#Sometimes these updates generate warning messages that are not important for learning or for the correctness of the code.\nwarnings.filterwarnings(\"ignore\")\n\nnp.random.seed(1)\nn = 40\nx = np.random.uniform(-4, 4, n)\nX = x.reshape(-1,1)\ny = 0.3 + 0.05 * x + 0.001 * x**7  + np.random.normal(0, 2,  n)\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.4, random_state=1)\nprint('X_train shape:', X_train.shape)\nprint('X_test shape: ', X_val.shape)\n\nplt.close()\nplt.scatter(X_train.reshape(-1,), y_train)\nplt.scatter(X_val.reshape(-1,), y_val, c='r')\nplt.show()\n\nfrom sklearn.preprocessing import PolynomialFeatures"
    },
    "8": {
      "pdf": [
        "materials/pdfs/lec08_classification_metrics.pdf",
        "Lec-08 Classification Metrics Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec08_classification_metrics.ipynb",
        "08 - Classification Metrics.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/confusion-matrix/",
        "Confusion Matrix Simulator"
      ],
      "code": "import numpy as np\nfrom sklearn.metrics import classification_report, confusion_matrix\nimport matplotlib.pyplot as plt\n\n#Example1\n#generate simple data\ny_true = np.array([1, 1, 0, 1, 0, 0, 0, 1, 1, 1])\nprint('y_true ',y_true)\n#assume that the predictor from your model gave us the following\ny_pred = np.array([1, 0, 0, 1, 0, 0, 1, 1, 0, 1])\nprint('y_pred ', y_pred)\nfrom sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay\n\n#Example1\n#generate simple data\ny_true = np.array([1, 1, 0, 1, 0, 0, 0, 1, 1, 1])\nprint(y_true)\n#assume that the predictor from your model gave us the following\ny_pred = np.array([1, 0, 0, 1, 0, 0, 1, 1, 0, 1])\nprint(y_pred)\nacc = np.sum(y_pred == y_true) / len(y_true)\nprint('Accuracy',  acc)\nprint('Confusion Matrix \\n', confusion_matrix(y_true, y_pred))"
    },
    "9": {
      "pdf": [
        "materials/pdfs/lec08_classification_metrics.pdf",
        "Lec-08 Classification Metrics Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec08_classification_metrics.ipynb",
        "08 - Classification Metrics.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/confusion-matrix/",
        "Confusion Matrix Simulator"
      ],
      "code": "import numpy as np\nfrom sklearn.metrics import classification_report, confusion_matrix\nimport matplotlib.pyplot as plt\n\n#Example1\n#generate simple data\ny_true = np.array([1, 1, 0, 1, 0, 0, 0, 1, 1, 1])\nprint('y_true ',y_true)\n#assume that the predictor from your model gave us the following\ny_pred = np.array([1, 0, 0, 1, 0, 0, 1, 1, 0, 1])\nprint('y_pred ', y_pred)\nfrom sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay\n\n#Example1\n#generate simple data\ny_true = np.array([1, 1, 0, 1, 0, 0, 0, 1, 1, 1])\nprint(y_true)\n#assume that the predictor from your model gave us the following\ny_pred = np.array([1, 0, 0, 1, 0, 0, 1, 1, 0, 1])\nprint(y_pred)\nacc = np.sum(y_pred == y_true) / len(y_true)\nprint('Accuracy',  acc)\nprint('Confusion Matrix \\n', confusion_matrix(y_true, y_pred))"
    },
    "10": {
      "pdf": [
        "materials/pdfs/lec09_logistic_regression.pdf",
        "Lec-09 Logistic Regression Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec09_logistic_regression.ipynb",
        "09 - Logistic Regression.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/logistic-regression/",
        "Logistic Regression Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nz = np.linspace(-10,10,100)\n#get the y-values for the sigmoid function\ny = 1 / (1 + np.exp(-z))\n\nplt.close()\n#size of the plotting window\nplt.rcParams[\"figure.figsize\"] = [6,4]\n#plot the sigmoid\nplt.plot(z,y)\n#plot the two horizontal and one vertical line\nplt.plot([-10,10],[1,1], linestyle=':', c=\"r\")\nplt.plot([-10,10],[0,0], linestyle=':', c=\"g\")\nplt.plot([0,0],[0,1], linewidth=1, c=\"dimgray\")\nplt.show()\n\n#generating data\nx1 = np.array([1, 2, 2, 4, 5]).reshape(5,1)\nx2 = np.array([5, 8, 3, 1, 2]).reshape(5,1)\nX = np.concatenate([x1, x2], axis = 1)\nlabel = np.array(['r', 'b', 'b', 'r', 'b'])\ny = np.where(label == 'b', 1, 0)\n\nprint(X)\nprint()\nprint(label)\nprint(y)"
    },
    "11": {
      "pdf": [
        "materials/pdfs/lec09_logistic_regression.pdf",
        "Lec-09 Logistic Regression Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec09_logistic_regression.ipynb",
        "09 - Logistic Regression.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/logistic-regression/",
        "Logistic Regression Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nz = np.linspace(-10,10,100)\n#get the y-values for the sigmoid function\ny = 1 / (1 + np.exp(-z))\n\nplt.close()\n#size of the plotting window\nplt.rcParams[\"figure.figsize\"] = [6,4]\n#plot the sigmoid\nplt.plot(z,y)\n#plot the two horizontal and one vertical line\nplt.plot([-10,10],[1,1], linestyle=':', c=\"r\")\nplt.plot([-10,10],[0,0], linestyle=':', c=\"g\")\nplt.plot([0,0],[0,1], linewidth=1, c=\"dimgray\")\nplt.show()\n\n#generating data\nx1 = np.array([1, 2, 2, 4, 5]).reshape(5,1)\nx2 = np.array([5, 8, 3, 1, 2]).reshape(5,1)\nX = np.concatenate([x1, x2], axis = 1)\nlabel = np.array(['r', 'b', 'b', 'r', 'b'])\ny = np.where(label == 'b', 1, 0)\n\nprint(X)\nprint()\nprint(label)\nprint(y)"
    },
    "12": {
      "pdf": [
        "materials/pdfs/lec10_knn_classifier.pdf",
        "Lec-10 KNN Classifier Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec10_knn_classifier.ipynb",
        "10 - KNN Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/knn/",
        "KNN Interactive Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n#make sure that you copy ClassificationPlotter from Files/Lectures \nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(391)\n\n#save (in X) 24 random numbers from interval [0,10]\n# reshape X as a 12-by-2 array\nX = np.random.uniform(0,10,24).reshape(12,2)\nprint(X)\n#so now X contains coordinates of 12 random points in a 10-by-10 square\n\n# save (in y) 6 RED and 6 BLUE values\ny = np.array(['red']*6 + ['blue']*6)\nprint(y)\n\nxticks = np.linspace(0, 10, 100)\nyticks = np.linspace(0, 10, 100)\n#np.meshgrids creates points with xticks as x-coordinates\n#and yticks as y-coordinates.  Both xgrid and ygrid are  100-by-100 arrays\nxgrid, ygrid = np.meshgrid(xticks, yticks)\nprint(xgrid.shape)\n#for every point in the GRID created above we compute its distance to a point (4,6)\n#and store it in Z.  Of course, Z is also 100-by-100\nZ = ((xgrid - 6)**2 + (ygrid - 4)**2)**0.5\nprint(Z.shape)\n\n\nplt.close()\nplt.rcParams[\"figure.figsize\"] = [6,6]\nplt.scatter(X[:5,0],X[:5,1], c='r')\nplt.scatter(X[5:,0],X[5:,1], c='b')\nplt.scatter([6],[4], c='k', marker='X', s=300)\n#plt.contouor plots the points in the GRID for which Z=Constant\n#the Constant is computed by taking  Constant = MinZ + i*(MaxZ - MinZ)/12\nplt.contour(xgrid, ygrid, Z, levels=12)\nplt.show()"
    },
    "13": {
      "pdf": [
        "materials/pdfs/lec10_knn_classifier.pdf",
        "Lec-10 KNN Classifier Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec10_knn_classifier.ipynb",
        "10 - KNN Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/knn/",
        "KNN Interactive Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n#make sure that you copy ClassificationPlotter from Files/Lectures \nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(391)\n\n#save (in X) 24 random numbers from interval [0,10]\n# reshape X as a 12-by-2 array\nX = np.random.uniform(0,10,24).reshape(12,2)\nprint(X)\n#so now X contains coordinates of 12 random points in a 10-by-10 square\n\n# save (in y) 6 RED and 6 BLUE values\ny = np.array(['red']*6 + ['blue']*6)\nprint(y)\n\nxticks = np.linspace(0, 10, 100)\nyticks = np.linspace(0, 10, 100)\n#np.meshgrids creates points with xticks as x-coordinates\n#and yticks as y-coordinates.  Both xgrid and ygrid are  100-by-100 arrays\nxgrid, ygrid = np.meshgrid(xticks, yticks)\nprint(xgrid.shape)\n#for every point in the GRID created above we compute its distance to a point (4,6)\n#and store it in Z.  Of course, Z is also 100-by-100\nZ = ((xgrid - 6)**2 + (ygrid - 4)**2)**0.5\nprint(Z.shape)\n\n\nplt.close()\nplt.rcParams[\"figure.figsize\"] = [6,6]\nplt.scatter(X[:5,0],X[:5,1], c='r')\nplt.scatter(X[5:,0],X[5:,1], c='b')\nplt.scatter([6],[4], c='k', marker='X', s=300)\n#plt.contouor plots the points in the GRID for which Z=Constant\n#the Constant is computed by taking  Constant = MinZ + i*(MaxZ - MinZ)/12\nplt.contour(xgrid, ygrid, Z, levels=12)\nplt.show()"
    },
    "14": {
      "pdf": [
        "materials/pdfs/lec10_knn_classifier.pdf",
        "Lec-10 KNN Classifier Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec10_knn_classifier.ipynb",
        "10 - KNN Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/knn/",
        "KNN Interactive Simulator"
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n#make sure that you copy ClassificationPlotter from Files/Lectures \nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(391)\n\n#save (in X) 24 random numbers from interval [0,10]\n# reshape X as a 12-by-2 array\nX = np.random.uniform(0,10,24).reshape(12,2)\nprint(X)\n#so now X contains coordinates of 12 random points in a 10-by-10 square\n\n# save (in y) 6 RED and 6 BLUE values\ny = np.array(['red']*6 + ['blue']*6)\nprint(y)\n\nxticks = np.linspace(0, 10, 100)\nyticks = np.linspace(0, 10, 100)\n#np.meshgrids creates points with xticks as x-coordinates\n#and yticks as y-coordinates.  Both xgrid and ygrid are  100-by-100 arrays\nxgrid, ygrid = np.meshgrid(xticks, yticks)\nprint(xgrid.shape)\n#for every point in the GRID created above we compute its distance to a point (4,6)\n#and store it in Z.  Of course, Z is also 100-by-100\nZ = ((xgrid - 6)**2 + (ygrid - 4)**2)**0.5\nprint(Z.shape)\n\n\nplt.close()\nplt.rcParams[\"figure.figsize\"] = [6,6]\nplt.scatter(X[:5,0],X[:5,1], c='r')\nplt.scatter(X[5:,0],X[5:,1], c='b')\nplt.scatter([6],[4], c='k', marker='X', s=300)\n#plt.contouor plots the points in the GRID for which Z=Constant\n#the Constant is computed by taking  Constant = MinZ + i*(MaxZ - MinZ)/12\nplt.contour(xgrid, ygrid, Z, levels=12)\nplt.show()"
    },
    "15": {
      "pdf": null,
      "nb": [
        "materials/notebooks/lec11_titanic_knn_logistic.ipynb",
        "11 - Titanic Dataset (KNN & Logistic).ipynb"
      ],
      "sim": null,
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler  # need to scale and convert our catogrical data to numerical encodes. [mean 0 and Sd=1]\n\ndf = pd.read_csv('data/titanic.txt', sep='\\t')\ndf.head(10)\n\n# you can also google the name of these all titanic victims\n\n#checking the size of the dataframe\nprint(df.shape)\n\n#checking how many NA values we have in each column of the dataframe\ndf.isna().sum()\n\nfemale_survival_rate = np.sum((df.Sex == 'female') & (df.Survived == 1)) / np.sum(df.Sex == 'female')\nmale_survival_rate = np.sum((df.Sex == 'male') & (df.Survived == 1)) / np.sum(df.Sex == 'male')\nsex_survival_rates = np.array([female_survival_rate, male_survival_rate])\nsex_death_rates = 1 - sex_survival_rates\n\nplt.figure(figsize=[6,4])\nplt.bar(range(2),sex_survival_rates, label='Survived', color='cornflowerblue')\nplt.bar(range(2),sex_death_rates, label='Died', bottom=sex_survival_rates, color='Salmon')\nplt.legend(loc=\"center left\", bbox_to_anchor=(1.03,0.5))\nplt.xticks(range(2), ['Female', 'Male'])\nplt.ylabel('Proportion')\nplt.title('Survival Rate by Sex')\nplt.show()"
    },
    "16": {
      "pdf": [
        "materials/pdfs/lec12_decision_tree.pdf",
        "Lec-12 Decision Tree Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec12_decision_tree.ipynb",
        "12 - Decision Tree Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/decision-tree/",
        "Decision Tree Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom ClassificationPlotter import plot_regions\nimport ipywidgets as widgets\nimport warnings\nwarnings.filterwarnings('ignore')\n\n\n\nfrom sklearn.tree import DecisionTreeClassifier, export_graphviz\nfrom sklearn.datasets import make_circles, make_blobs\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nX = np.array([[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3]])\ny = np.array([0,0,0,  0,0,2,  1,2,2,  2,1,1])\n\n# we will run the DecisionTreeClassifier with   max_depth=1\n# this means that we will have only 1 node (the root) and only 1 subdivision of our data space\ntree_mod_01 = DecisionTreeClassifier(criterion='gini', max_depth=1, random_state=2) #It fixes the randomness so results don\u2019t change every time.\ntree_mod_01.fit(X,y)\nplot_regions(tree_mod_01, X, y, fig_size=[8,6])\n\n#export_graphviz(tree_mod_01, out_file='images/tree_01.dot', filled=True, rounded=True)\n# Convert to png using system command (requires Graphviz)\n#from subprocess import call\n#call(['dot', '-Tpng', 'images/tree_01.dot', '-o', 'tree.png', '-Gdpi=600'])\n\n# Display images/tree_01.png  in jupyter notebook\nfrom IPython.display import Image\nImage(filename = 'images/tree_01.png')"
    },
    "17": {
      "pdf": [
        "materials/pdfs/lec12_decision_tree.pdf",
        "Lec-12 Decision Tree Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec12_decision_tree.ipynb",
        "12 - Decision Tree Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/decision-tree/",
        "Decision Tree Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom ClassificationPlotter import plot_regions\nimport ipywidgets as widgets\nimport warnings\nwarnings.filterwarnings('ignore')\n\n\n\nfrom sklearn.tree import DecisionTreeClassifier, export_graphviz\nfrom sklearn.datasets import make_circles, make_blobs\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nX = np.array([[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3]])\ny = np.array([0,0,0,  0,0,2,  1,2,2,  2,1,1])\n\n# we will run the DecisionTreeClassifier with   max_depth=1\n# this means that we will have only 1 node (the root) and only 1 subdivision of our data space\ntree_mod_01 = DecisionTreeClassifier(criterion='gini', max_depth=1, random_state=2) #It fixes the randomness so results don\u2019t change every time.\ntree_mod_01.fit(X,y)\nplot_regions(tree_mod_01, X, y, fig_size=[8,6])\n\n#export_graphviz(tree_mod_01, out_file='images/tree_01.dot', filled=True, rounded=True)\n# Convert to png using system command (requires Graphviz)\n#from subprocess import call\n#call(['dot', '-Tpng', 'images/tree_01.dot', '-o', 'tree.png', '-Gdpi=600'])\n\n# Display images/tree_01.png  in jupyter notebook\nfrom IPython.display import Image\nImage(filename = 'images/tree_01.png')"
    },
    "18": {
      "pdf": [
        "materials/pdfs/lec12_decision_tree.pdf",
        "Lec-12 Decision Tree Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec12_decision_tree.ipynb",
        "12 - Decision Tree Classifier.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/decision-tree/",
        "Decision Tree Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\nfrom ClassificationPlotter import plot_regions\nimport ipywidgets as widgets\nimport warnings\nwarnings.filterwarnings('ignore')\n\n\n\nfrom sklearn.tree import DecisionTreeClassifier, export_graphviz\nfrom sklearn.datasets import make_circles, make_blobs\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nX = np.array([[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3]])\ny = np.array([0,0,0,  0,0,2,  1,2,2,  2,1,1])\n\n# we will run the DecisionTreeClassifier with   max_depth=1\n# this means that we will have only 1 node (the root) and only 1 subdivision of our data space\ntree_mod_01 = DecisionTreeClassifier(criterion='gini', max_depth=1, random_state=2) #It fixes the randomness so results don\u2019t change every time.\ntree_mod_01.fit(X,y)\nplot_regions(tree_mod_01, X, y, fig_size=[8,6])\n\n#export_graphviz(tree_mod_01, out_file='images/tree_01.dot', filled=True, rounded=True)\n# Convert to png using system command (requires Graphviz)\n#from subprocess import call\n#call(['dot', '-Tpng', 'images/tree_01.dot', '-o', 'tree.png', '-Gdpi=600'])\n\n# Display images/tree_01.png  in jupyter notebook\nfrom IPython.display import Image\nImage(filename = 'images/tree_01.png')"
    },
    "19": {
      "pdf": [
        "materials/pdfs/lec12_decision_tree.pdf",
        "Lec-12 Decision Tree Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec13_decision_tree_titanic.ipynb",
        "13 - Decision Tree on Titanic.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/decision-tree/",
        "Decision Tree Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nfrom sklearn.tree import DecisionTreeClassifier, export_graphviz\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\ndf = pd.read_csv('data/titanic.txt', sep='\\t')\ndf.head(5)\n\nXnum = df.iloc[:, [4]].values\nXcat = df.iloc[:, [1, 3]].values.astype('str')\ny = df.iloc[:, 0].values\n\nXnum_train, Xnum_holdout, y_train, y_holdout = train_test_split(Xnum, y, test_size = 0.3, random_state=1)\nXnum_val, Xnum_test, y_val, y_test = train_test_split(Xnum_holdout, y_holdout, test_size = 0.5, random_state=1)\n\nXcat_train, Xcat_holdout, y_train, y_holdout = train_test_split(Xcat, y, test_size = 0.3, random_state=1)\nXcat_val, Xcat_test, y_val, y_test = train_test_split(Xcat_holdout, y_holdout, test_size = 0.5, random_state=1)\n\nprint(df.shape)\nprint(Xnum_train.shape)\nprint(Xnum_val.shape)\nprint(Xnum_test.shape)\nprint()\nprint(Xcat_train.shape)\nprint(Xcat_val.shape)\nprint(Xcat_test.shape)\n\nencoder = OneHotEncoder(sparse_output=False)\nencoder.fit(Xcat_train)\n\nXenc_train = encoder.transform(Xcat_train)\nXenc_val   = encoder.transform(Xcat_val)\nXenc_test  = encoder.transform(Xcat_test)\n\nprint(Xenc_train.shape)\nprint(Xenc_val.shape)\nprint(Xenc_test.shape)"
    },
    "20": {
      "pdf": null,
      "nb": [
        "materials/notebooks/lec14_voting_classifier.ipynb",
        "14 - Voting Classifiers.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/voting-classifier/",
        "Voting Classifier Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nfrom sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\nfrom ClassificationPlotter import plot_regions\n\nimport warnings\nwarnings.filterwarnings('ignore')\n\nfrom sklearn.datasets import make_circles, make_classification\n\nnp.random.seed(4643)\nX, y = make_classification(n_samples=500, n_classes=4, n_clusters_per_class=1, n_features=2, n_redundant=0, class_sep=0.8)\n#the clusters are centered around the vertices of a square with -1<x0<1  and -1<x1<1\n#(i.e. a hypercube of dimension n_features=2) \nplt.figure(figsize=[8,6])\nplt.scatter(X[:,0], X[:,1], c=y, cmap='rainbow', edgecolor='k')\nplt.show()\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.5, random_state=1)\nprint(X_train.shape)\nprint(X_val.shape)\n\nprint()\nprint(X_train[:5])\n\ntr_acc = []\nva_acc = []\nexp_list = np.linspace(-3, 3, 100)\n\nfor k in exp_list:\n    temp_mod = LogisticRegression(solver='lbfgs', C=10**k, multi_class='auto')\n    temp_mod.fit(X_train, y_train)\n    tr_acc.append(temp_mod.score(X_train, y_train))\n    va_acc.append(temp_mod.score(X_val, y_val))\n    \nplt.figure(figsize=([6,4]))\nplt.plot(exp_list, tr_acc, label='Training Accuracy')\nplt.plot(exp_list, va_acc, label='Validation Accuracy')\nplt.xlabel('log(C)')\nplt.ylabel('Accuracy')\nplt.legend()\nplt.show()"
    },
    "21": {
      "pdf": null,
      "nb": [
        "materials/notebooks/lec15_voting_classifier_titanic.ipynb",
        "15 - Voting Classifier on Titanic.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/voting-classifier/",
        "Voting Classifier Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import VotingClassifier\n\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nimport warnings\nwarnings.filterwarnings('ignore')\n\ndf = pd.read_csv('data/titanic.txt', sep='\\t')\ndf.head(5)\n\nXnum = df.iloc[:, [4]].values\nXcat = df.iloc[:, [1, 3]].values.astype('str')\ny = df.iloc[:, 0].values\n\nXnum_train, Xnum_holdout, y_train, y_holdout = train_test_split(Xnum, y, test_size = 0.3, random_state=1)\nXnum_val, Xnum_test, y_val, y_test = train_test_split(Xnum_holdout, y_holdout, test_size = 0.5, random_state=1)\n\nXcat_train, Xcat_holdout, y_train, y_holdout = train_test_split(Xcat, y, test_size = 0.3, random_state=1)\nXcat_val, Xcat_test, y_val, y_test = train_test_split(Xcat_holdout, y_holdout, test_size = 0.5, random_state=1)\n\nprint(df.shape)\nprint(Xnum_train.shape)\nprint(Xnum_val.shape)\nprint(Xnum_test.shape)\nprint()\nprint(Xcat_train.shape)\nprint(Xcat_val.shape)\nprint(Xcat_test.shape)\n\nencoder = OneHotEncoder(sparse_output=False)\nencoder.fit(Xcat_train)\n\nXenc_train = encoder.transform(Xcat_train)\nXenc_val   = encoder.transform(Xcat_val)\nXenc_test  = encoder.transform(Xcat_test)\n\nprint(Xenc_train.shape)\nprint(Xenc_val.shape)\nprint(Xenc_test.shape)"
    },
    "22": {
      "pdf": [
        "materials/pdfs/lec16_bootstrap.pdf",
        "Lec-16 Bootstrap Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec16_random_forests.ipynb",
        "16 - Random Forests & Bootstrap.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/bootstrap/",
        "Bootstrap Simulator"
      ],
      "code": "import warnings\nwarnings.filterwarnings('ignore')\n\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nfrom sklearn.datasets import make_classification\n\nfrom sklearn.model_selection import train_test_split\n\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.neighbors import KNeighborsClassifier\n\nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(40)\nX, y = make_classification(n_samples=500, n_classes=4, n_clusters_per_class=1, \n                           n_features=2, n_redundant=0, class_sep=0.8)\n\nplt.figure(figsize=[8,6])\nplt.scatter(X[:,0], X[:,1], c=y, cmap='rainbow', edgecolor='k')\nplt.show()\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=5)\nprint(X_train.shape)\nprint(X_val.shape)\n\ntr_acc = []\nva_acc = []\nK_list = range(1,100)\n\nfor k in K_list:\n    temp_mod = KNeighborsClassifier(k)\n    temp_mod.fit(X_train, y_train)\n    tr_acc.append(temp_mod.score(X_train, y_train))\n    va_acc.append(temp_mod.score(X_val, y_val))\n    \nplt.figure(figsize=([6,4]))\nplt.plot(K_list, tr_acc, label='Training Accuracy')\nplt.plot(K_list, va_acc, label='Validation Accuracy')\nplt.xlabel('K')\nplt.ylabel('Accuracy')\nplt.legend()\nplt.show()\n\nidx = np.argmax(va_acc)\nbest_K = K_list[idx]\nprint(best_K)\n\nknn_mod = KNeighborsClassifier(best_K)\nknn_mod.fit(X_train, y_train)\n\nprint('Training Accuracy:  ', knn_mod.score(X_train, y_train))\nprint('Validation Accuracy:', knn_mod.score(X_val, y_val))"
    },
    "23": {
      "pdf": [
        "materials/pdfs/lec16_bagging_random_forest.pdf",
        "Lec-16 Bagging & Random Forest Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec16_random_forests.ipynb",
        "16 - Random Forests.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/random-forest/",
        "Random Forest Simulator"
      ],
      "code": "import warnings\nwarnings.filterwarnings('ignore')\n\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nfrom sklearn.datasets import make_classification\n\nfrom sklearn.model_selection import train_test_split\n\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.neighbors import KNeighborsClassifier\n\nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(40)\nX, y = make_classification(n_samples=500, n_classes=4, n_clusters_per_class=1, \n                           n_features=2, n_redundant=0, class_sep=0.8)\n\nplt.figure(figsize=[8,6])\nplt.scatter(X[:,0], X[:,1], c=y, cmap='rainbow', edgecolor='k')\nplt.show()\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=5)\nprint(X_train.shape)\nprint(X_val.shape)\n\ntr_acc = []\nva_acc = []\nK_list = range(1,100)\n\nfor k in K_list:\n    temp_mod = KNeighborsClassifier(k)\n    temp_mod.fit(X_train, y_train)\n    tr_acc.append(temp_mod.score(X_train, y_train))\n    va_acc.append(temp_mod.score(X_val, y_val))\n    \nplt.figure(figsize=([6,4]))\nplt.plot(K_list, tr_acc, label='Training Accuracy')\nplt.plot(K_list, va_acc, label='Validation Accuracy')\nplt.xlabel('K')\nplt.ylabel('Accuracy')\nplt.legend()\nplt.show()\n\nidx = np.argmax(va_acc)\nbest_K = K_list[idx]\nprint(best_K)\n\nknn_mod = KNeighborsClassifier(best_K)\nknn_mod.fit(X_train, y_train)\n\nprint('Training Accuracy:  ', knn_mod.score(X_train, y_train))\nprint('Validation Accuracy:', knn_mod.score(X_val, y_val))"
    },
    "24": {
      "pdf": [
        "materials/pdfs/lec16_bagging_random_forest.pdf",
        "Lec-16 Bagging & Random Forest Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec16_random_forests.ipynb",
        "16 - Random Forests.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/random-forest/",
        "Random Forest Simulator"
      ],
      "code": "import warnings\nwarnings.filterwarnings('ignore')\n\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nfrom sklearn.datasets import make_classification\n\nfrom sklearn.model_selection import train_test_split\n\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.neighbors import KNeighborsClassifier\n\nfrom ClassificationPlotter import plot_regions\n\nnp.random.seed(40)\nX, y = make_classification(n_samples=500, n_classes=4, n_clusters_per_class=1, \n                           n_features=2, n_redundant=0, class_sep=0.8)\n\nplt.figure(figsize=[8,6])\nplt.scatter(X[:,0], X[:,1], c=y, cmap='rainbow', edgecolor='k')\nplt.show()\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=5)\nprint(X_train.shape)\nprint(X_val.shape)\n\ntr_acc = []\nva_acc = []\nK_list = range(1,100)\n\nfor k in K_list:\n    temp_mod = KNeighborsClassifier(k)\n    temp_mod.fit(X_train, y_train)\n    tr_acc.append(temp_mod.score(X_train, y_train))\n    va_acc.append(temp_mod.score(X_val, y_val))\n    \nplt.figure(figsize=([6,4]))\nplt.plot(K_list, tr_acc, label='Training Accuracy')\nplt.plot(K_list, va_acc, label='Validation Accuracy')\nplt.xlabel('K')\nplt.ylabel('Accuracy')\nplt.legend()\nplt.show()\n\nidx = np.argmax(va_acc)\nbest_K = K_list[idx]\nprint(best_K)\n\nknn_mod = KNeighborsClassifier(best_K)\nknn_mod.fit(X_train, y_train)\n\nprint('Training Accuracy:  ', knn_mod.score(X_train, y_train))\nprint('Validation Accuracy:', knn_mod.score(X_val, y_val))"
    },
    "25": {
      "pdf": [
        "materials/pdfs/lec17_svm_theory.pdf",
        "Lec-17 Support Vector Machine Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec17_svm_intro.ipynb",
        "17 - SVM Introduction.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/support-vector-machine/",
        "Linear SVM Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nimport warnings\nwarnings.filterwarnings('ignore')\n \nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn import datasets\nfrom sklearn.datasets import make_blobs, make_gaussian_quantiles, make_moons, make_circles, make_classification\n\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import LinearSVC\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\niris = datasets.load_iris()\n#google datasets.load_iris() to learn more about it\n#print( iris)\n#see what IRIS dataset contains...\n\n#iris.data          # features (inputs) SL, SW, PL, PW\n#iris.target        # labels (outputs) 0,1,2\nprint(iris.feature_names) # names of features\nprint(iris.target_names)  # class names\n#iris.DESCR         # full description"
    },
    "26": {
      "pdf": [
        "materials/pdfs/lec17_svm_kernel.pdf",
        "Lec-17 Kernel of SVM Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec17_svm_intro.ipynb",
        "17 - SVM Introduction.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/rbf-kernel-svm/",
        "RBF Kernel SVM Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nimport warnings\nwarnings.filterwarnings('ignore')\n \nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn import datasets\nfrom sklearn.datasets import make_blobs, make_gaussian_quantiles, make_moons, make_circles, make_classification\n\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import LinearSVC\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\niris = datasets.load_iris()\n#google datasets.load_iris() to learn more about it\n#print( iris)\n#see what IRIS dataset contains...\n\n#iris.data          # features (inputs) SL, SW, PL, PW\n#iris.target        # labels (outputs) 0,1,2\nprint(iris.feature_names) # names of features\nprint(iris.target_names)  # class names\n#iris.DESCR         # full description"
    },
    "27": {
      "pdf": [
        "materials/pdfs/lec17_svm_rbf_soft_margin.pdf",
        "Lec-17 Soft Margin & RBF Notes (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec17_svm_intro.ipynb",
        "17 - SVM Introduction.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/rbf-kernel-svm/",
        "RBF Kernel SVM Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nimport warnings\nwarnings.filterwarnings('ignore')\n \nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn import datasets\nfrom sklearn.datasets import make_blobs, make_gaussian_quantiles, make_moons, make_circles, make_classification\n\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import LinearSVC\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\niris = datasets.load_iris()\n#google datasets.load_iris() to learn more about it\n#print( iris)\n#see what IRIS dataset contains...\n\n#iris.data          # features (inputs) SL, SW, PL, PW\n#iris.target        # labels (outputs) 0,1,2\nprint(iris.feature_names) # names of features\nprint(iris.target_names)  # class names\n#iris.DESCR         # full description"
    },
    "28": {
      "pdf": [
        "materials/pdfs/lec17_svm_theory.pdf",
        "Lec-17 Support Vector Machine Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec17_svm_intro.ipynb",
        "17 - SVM Introduction.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/support-vector-machine/",
        "Linear SVM Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nimport warnings\nwarnings.filterwarnings('ignore')\n \nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn import datasets\nfrom sklearn.datasets import make_blobs, make_gaussian_quantiles, make_moons, make_circles, make_classification\n\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import LinearSVC\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\niris = datasets.load_iris()\n#google datasets.load_iris() to learn more about it\n#print( iris)\n#see what IRIS dataset contains...\n\n#iris.data          # features (inputs) SL, SW, PL, PW\n#iris.target        # labels (outputs) 0,1,2\nprint(iris.feature_names) # names of features\nprint(iris.target_names)  # class names\n#iris.DESCR         # full description"
    },
    "29": {
      "pdf": [
        "materials/pdfs/lec17_svm_kernel.pdf",
        "Lec-17 Kernel of SVM Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec18_svm_part1.ipynb",
        "18 - SVM Coding Part 1.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/rbf-kernel-svm/",
        "RBF Kernel SVM Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nimport warnings\nwarnings.filterwarnings('ignore')\n \nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn.datasets import make_blobs, make_gaussian_quantiles, make_moons, make_circles, make_classification\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\n#think about the SVM as the algorithm making the WIDEST possible street between the classes.\n#this is called \"LARGE MARGIN CLASSIFICATION\".\n# in this code chunk change the value of the regularization parameter C\n#note that making C SMALLER makes the street margins wider.   It also changes the direction of the \"street\".\n\n#note that with C=5.00 we get the PERFECT classification but with the very NARROW margins.  \n#This classification will probably misclassify many instances in the validation data set...\n\n#note that with C=0.01 we get only .98 ACCURACY (2 out of 100 points are misclassified)\n#but the margins are WIDE.   This classification will probably work better on the validation data set...\n\n%run -i Snippets/snippet10.py"
    },
    "30": {
      "pdf": [
        "materials/pdfs/lec17_svm_rbf_soft_margin.pdf",
        "Lec-17 Soft Margin & RBF Notes (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec19_svm_part2.ipynb",
        "19 - SVM Coding Part 2.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/rbf-kernel-svm/",
        "RBF Kernel SVM Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\n\nimport warnings\nwarnings.filterwarnings('ignore')\n\n \nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn.datasets import *\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\n\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nmod_01 = SVC(kernel='rbf', C=20, gamma=0.5)\nmod_01.fit(X1, y1)\nprint('Training Accuracy:', mod_01.score(X1, y1))\n\nnp.random.seed(159)\nX2, y2 = make_moons(n_samples=100, noise=0.1)\n\nplt.figure(figsize = [8,6])\nplt.scatter(X2[:, 0], X2[:, 1], marker='o', c=y2, s=50, edgecolor='k', cmap='rainbow')\nplt.show()\n\nmod_02 = SVC(kernel='rbf', C=20, gamma=1.6)\nmod_02.fit(X2, y2)\nprint('Training Accuracy:', mod_02.score(X2, y2))\n\nnp.random.seed(7530)\nX3, y3 = make_blobs(n_samples=100, centers=6, n_features=2, cluster_std=2)\ny3 = np.where(y3%2 == 0, 0, np.where(y3%2 == 1, 1, y3))\n\n\nplt.figure(figsize = [8,6])\nplt.scatter(X3[:, 0], X3[:, 1], marker='o', c=y3, s=50, edgecolor='k', cmap='rainbow')\nplt.show()"
    },
    "31": {
      "pdf": [
        "materials/pdfs/lec17_svm_theory.pdf",
        "Lec-17 Support Vector Machine Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec20_svm_part3.ipynb",
        "20 - SVM Coding Part 3.ipynb"
      ],
      "sim": null,
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nimport warnings\nwarnings.filterwarnings('ignore')\n\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn.datasets import *\nfrom sklearn.model_selection import train_test_split\n\n\nfrom ClassificationPlotter import plot_regions\nfrom ipywidgets import *\n\n#we generate \nsd = np.random.choice(range(9999))\n#print(sd)\nnp.random.seed(9997)\nX1, y1 = make_blobs(n_samples=100, centers=6, n_features=2, cluster_std=2)\nprint(y1[0:5])\n\ny1 = np.where(y1%3 == 0, 0, np.where(y1%3 == 1, 1, np.where(y1%3 == 2, 2, y1)))\n\n\nplt.figure(figsize = [8,6])\nplt.scatter(X1[:, 0], X1[:, 1], marker='o', c=y1, s=50, edgecolor='k', cmap='rainbow')\nplt.show()\n\n#xxx = np.hstack( (X1, y1) )\n\n#Using SVC() on multi-class problems is simple.  The implementation detects the number of classes and acts accordingly...\nmodel_all = SVC(kernel='rbf', C=5, gamma=0.1)\nmodel_all.fit(X1, y1)\n\nplot_regions(model_all, X1, y1, fig_size=[8,6], num_ticks=200)"
    },
    "32": {
      "pdf": [
        "materials/pdfs/lec21_cross_validation.pdf",
        "Lec-21 Cross Validation Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec21_kfold_cv.ipynb",
        "21 - K-Fold Cross Validation.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/split/",
        "Cross Validation Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\nimport warnings\nwarnings.filterwarnings('ignore')\n\n# Models we will compare\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.svm import SVC\n\n# Dataset generator\nfrom sklearn.datasets import make_classification\n\nprint(\"All imports successful! \")\n\nnp.random.seed(1)\n\nX, y = make_classification(\n    n_samples=250,       # 250 data points\n    n_features=6,        # 6 input features\n    n_informative=6,     # all 6 are useful\n    n_redundant=0,       # no redundant features\n    n_classes=7,         # 7 classes to predict\n    class_sep=2          # classes are fairly spread out\n)\n\nprint(\"Shape of X:\", np.shape(X))   # (250 rows, 6 columns)\nprint(\"First 5 rows of X:\")\nprint(X[0:5, :])\nprint(\"\\nFirst 20 labels (y):\", y[0:20])\n\nmultipliers = [0.01, 100, 0.1, 10, 1, 5]\n\nfor i in range(0, 6):\n    X[:, i] = multipliers[i] * X[:, i]\n\nnp.set_printoptions(suppress=True, precision=2)\n\nprint(\"Distribution of Features after scaling:\")\nprint(\"Min: \", np.min(X, axis=0))\nprint(\"Max: \", np.max(X, axis=0))\nprint(\"Mean:\", np.mean(X, axis=0))\nprint(\"SDev:\", np.std(X, axis=0))\n\n# Notice: Feature 1 has a standard deviation of ~223, while Feature 0 has ~0.02!\n# This is a HUGE difference in scale."
    },
    "33": {
      "pdf": [
        "materials/pdfs/lec21_cross_validation.pdf",
        "Lec-21 Cross Validation Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec21_kfold_cv.ipynb",
        "21 - K-Fold Cross Validation.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/split/",
        "Cross Validation Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\nimport warnings\nwarnings.filterwarnings('ignore')\n\n# Models we will compare\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.svm import SVC\n\n# Dataset generator\nfrom sklearn.datasets import make_classification\n\nprint(\"All imports successful! \")\n\nnp.random.seed(1)\n\nX, y = make_classification(\n    n_samples=250,       # 250 data points\n    n_features=6,        # 6 input features\n    n_informative=6,     # all 6 are useful\n    n_redundant=0,       # no redundant features\n    n_classes=7,         # 7 classes to predict\n    class_sep=2          # classes are fairly spread out\n)\n\nprint(\"Shape of X:\", np.shape(X))   # (250 rows, 6 columns)\nprint(\"First 5 rows of X:\")\nprint(X[0:5, :])\nprint(\"\\nFirst 20 labels (y):\", y[0:20])\n\nmultipliers = [0.01, 100, 0.1, 10, 1, 5]\n\nfor i in range(0, 6):\n    X[:, i] = multipliers[i] * X[:, i]\n\nnp.set_printoptions(suppress=True, precision=2)\n\nprint(\"Distribution of Features after scaling:\")\nprint(\"Min: \", np.min(X, axis=0))\nprint(\"Max: \", np.max(X, axis=0))\nprint(\"Mean:\", np.mean(X, axis=0))\nprint(\"SDev:\", np.std(X, axis=0))\n\n# Notice: Feature 1 has a standard deviation of ~223, while Feature 0 has ~0.02!\n# This is a HUGE difference in scale."
    },
    "34": {
      "pdf": [
        "materials/pdfs/lec21_cross_validation.pdf",
        "Lec-21 Cross Validation Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec22_grid_search.ipynb",
        "22 - GridSearchCV & RandomizedSearchCV.ipynb"
      ],
      "sim": null,
      "code": "from sklearn import svm, datasets\nimport pandas as pd\nimport numpy as np\n\n# Load the built-in Iris dataset from sklearn\niris = datasets.load_iris()\n\n# iris.data    -> feature matrix (150 x 4)\n# iris.target  -> labels as integers (0, 1, 2)\n# iris.target_names -> ['setosa', 'versicolor', 'virginica']\n\nprint(\"Feature names:\", iris.feature_names)\nprint(\"Target names: \", iris.target_names)\nprint(\"Dataset shape:\", iris.data.shape)\n\n# Build a readable DataFrame\ndf = pd.DataFrame(iris.data, columns=iris.feature_names)\ndf['flower'] = iris.target\n\n# Map integer labels -> string names using a lambda\ndf['flower'] = df['flower'].apply(lambda x: iris.target_names[x])\n\n# Show rows 47\u2013149 to see all three classes\ndf[47:150]\n\nfrom sklearn.model_selection import train_test_split\n\n# Split: 70% train, 30% test\n# random_state can be set for reproducibility (e.g., random_state=42)\nX_train, X_test, y_train, y_test = train_test_split(\n    iris.data, iris.target, test_size=0.3\n)\n\nprint(f\"Training samples: {len(X_train)}\")\nprint(f\"Test samples:     {len(X_test)}\")\n\n# Train SVM with RBF kernel and C=30\n# C=30 is a manual guess \u2014 is it the best? We don't know yet!\nmodel = svm.SVC(kernel='rbf', C=30, gamma='auto')\nmodel.fit(X_train, y_train)\n\nscore = model.score(X_test, y_test)\nprint(f\"Test Accuracy: {score:.4f}\")"
    },
    "35": {
      "pdf": [
        "materials/pdfs/lec23_unsupervised_ml.pdf",
        "Lec-23 Unsupervised Learning Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec23_pca.ipynb",
        "23 - PCA Notebook.ipynb"
      ],
      "sim": null,
      "code": "import warnings\nwarnings.filterwarnings('ignore')\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom mpl_toolkits.mplot3d import Axes3D\nimport seaborn as sns\n\nfrom sklearn.decomposition import PCA\n\n# Generate and plot synthetic dataset \nnp.random.seed(1)\nn = 50\nv0 = np.random.normal(0,1.2,[n,1])\nv1 = np.random.normal(0,0.6,[n,1])\nX = np.hstack([v0 + v1, 0.8*v0 - v1])\n\nmu = np.mean(X, axis=0)\nprint(mu)\n\nplt.figure(figsize=[3,3])\nplt.scatter(X[:,0], X[:,1], c='grey')\nplt.scatter(mu[0], mu[1], c='darkorange', edgecolor='k', s=120)\nplt.xlim([-4,4])\nplt.ylim([-4,4])\nplt.show()\n\n# Find transformed coordinates and principal components\npca = PCA(n_components=2)\nZ = pca.fit_transform(X)\n\nprint('Original Feature Values,  X:')\nprint(X[:5,:])\nprint()\n\nmu = np.mean(X, axis=0)\nXs = X- mu\nprint('Scaled Feature Values,  Xs:')\nprint(Xs[:5,:])\nprint()\n\n\nprint('Transformed Feature Values,  Z:')\nprint(Z[:5,:])\n\n# Plot the tranformed dataset (i.e. plot the Z's instead of X's) \nmuZ = np.mean(Z, axis=0)\n\nplt.figure(figsize=[3,3])\nplt.scatter(Z[:,0], Z[:,1], c='blue')\nplt.scatter(muZ[0], muZ[1], c='darkgreen', edgecolor='k', s=120)\nplt.xlim([-4,4])\nplt.ylim([-4,4])\nplt.show()"
    },
    "36": {
      "pdf": [
        "materials/pdfs/lec23_unsupervised_ml.pdf",
        "Lec-23 Unsupervised Learning Slides (PDF)"
      ],
      "nb": [
        "materials/notebooks/lec24_kmeans_clustering.ipynb",
        "24 - K-Means Clustering.ipynb"
      ],
      "sim": [
        "https://sagarkalauni.github.io/k-mean-clustering/",
        "K-Means Clustering Simulator"
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\n\nimport warnings    # Python and its libraries are updated frequently. \n#Sometimes these updates generate warning messages that are not important for learning or for the correctness of the code.\nwarnings.filterwarnings(\"ignore\")\n\nX, y_true = make_blobs(n_samples=300, centers=4, cluster_std=1.9, random_state=42)\n\nplt.figure(figsize=(7,5))\nplt.scatter(X[:,0], X[:,1])\nplt.title('Synthetic Dataset')\nplt.show()\n\nkmeans = KMeans(n_clusters=4, init='k-means++', n_init=10, random_state=42)\ny_kmeans = kmeans.fit_predict(X)\n\nplt.figure(figsize=(7,5))\nplt.scatter(X[:,0], X[:,1], c=y_kmeans, cmap='viridis')\ncenters = kmeans.cluster_centers_\nplt.scatter(centers[:,0], centers[:,1], c='red', s=200, marker='X')\nplt.title('K-Means Clustering Results')\nplt.show()"
    }
  }
};

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function isVideoUnlocked() {
    return localStorage.getItem(VIDEO_STORAGE_KEY) === 'true';
  }

  function setVideoUnlocked() {
    localStorage.setItem(VIDEO_STORAGE_KEY, 'true');
    updateNavVideoBadge();
  }

  function updateNavVideoBadge() {
    const btn = document.getElementById('nav-video-unlock-btn');
    if (!btn) return;
    if (isVideoUnlocked()) {
      btn.textContent = 'Videos Unlocked ✓';
      btn.classList.add('unlocked-pill');
    } else {
      btn.textContent = '🔒 Unlock Videos';
      btn.classList.remove('unlocked-pill');
    }
  }

  function openVideoPasscodeModal() {
    const modal = document.getElementById('access-modal');
    if (modal) modal.classList.add('active');
    const input = document.getElementById('access-code-input');
    if (input) setTimeout(() => input.focus(), 100);
  }

  function closeVideoPasscodeModal() {
    const modal = document.getElementById('access-modal');
    if (modal) modal.classList.remove('active');
  }

  function renderLectureResources(pageName, idx) {
    const res = (RESOURCE_DATA[pageName] && RESOURCE_DATA[pageName][String(idx)]) || null;

    // 1. Render Resources Bar inside the lecture details card
    let bar = document.getElementById('lecture-resources-bar');
    const titleEl = document.getElementById('lecture-detail-title');
    if (!bar && titleEl && titleEl.parentElement) {
      bar = document.createElement('div');
      bar.id = 'lecture-resources-bar';
      bar.className = 'lecture-resources-bar';
      titleEl.insertAdjacentElement('afterend', bar);
    }

    let pdfViewer = document.getElementById('lecture-pdf-viewer');
    if (!pdfViewer && bar) {
      pdfViewer = document.createElement('div');
      pdfViewer.id = 'lecture-pdf-viewer';
      pdfViewer.style.display = 'none';
      pdfViewer.className = 'pdf-viewer-wrap';
      bar.insertAdjacentElement('afterend', pdfViewer);
    }
    if (pdfViewer) {
      pdfViewer.style.display = 'none';
      pdfViewer.innerHTML = '';
    }

    if (bar) {
      if (!res || (!res.pdf && !res.nb && !res.sim)) {
        bar.style.display = 'none';
        bar.innerHTML = '';
      } else {
        bar.style.display = 'flex';
        const parts = [];
        if (res.pdf) {
          parts.push(`
            <button type="button" class="res-btn res-btn-pdf" onclick="window.MLResources.togglePdfPreview('${res.pdf[0]}', '${escapeHtml(res.pdf[1])}')">
              📄 Preview Lecture PDF
            </button>
            <a class="res-btn res-btn-pdf-dl" href="${res.pdf[0]}" target="_blank" download>
              ⬇ Download PDF
            </a>
          `);
        }
        if (res.nb) {
          parts.push(`
            <a class="res-btn res-btn-nb" href="${res.nb[0]}" download>
              📓 Download Notebook (.ipynb)
            </a>
          `);
        }
        if (res.sim) {
          parts.push(`
            <a class="res-btn res-btn-sim" href="${res.sim[0]}" target="_blank" rel="noopener">
              ⚡ ${escapeHtml(res.sim[1])}
            </a>
          `);
        }
        bar.innerHTML = parts.join('');
      }
    }

    // 2. Enhance the Code / Commands tab with real code extracted from the lecture's .ipynb notebook
    const cmdEl = document.getElementById('lecture-detail-commands');
    if (cmdEl && res && res.code) {
      const safeCode = escapeHtml(res.code);
      const nbLabel = res.nb ? res.nb[1] : 'Lecture Notebook';
      cmdEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:0.75rem;">
          <span class="badge badge-teal">FROM COURSE NOTEBOOK: ${escapeHtml(nbLabel)}</span>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-cyber-outline" style="padding:0.3rem 0.85rem; font-size:0.72rem;" onclick="window.MLResources.copyLectureCode()">Copy Code</button>
            ${res.nb ? `<a class="btn-cyber" style="padding:0.3rem 0.85rem; font-size:0.72rem;" href="${res.nb[0]}" download>Download .ipynb</a>` : ''}
          </div>
        </div>
        <pre id="active-lecture-code" class="code-block"><code>${safeCode}</code></pre>
      `;
    }
  }

  function togglePdfPreview(pdfUrl, title) {
    const viewer = document.getElementById('lecture-pdf-viewer');
    if (!viewer) return;
    if (viewer.style.display === 'block' && viewer.dataset.url === pdfUrl) {
      viewer.style.display = 'none';
      viewer.innerHTML = '';
      return;
    }
    viewer.dataset.url = pdfUrl;
    viewer.style.display = 'block';
    viewer.innerHTML = `
      <div class="pdf-viewer-header">
        <span>📄 ${title}</span>
        <div style="display:flex; gap:8px;">
          <a href="${pdfUrl}" target="_blank" class="btn-cyber-outline" style="padding:0.25rem 0.75rem; font-size:0.72rem;">Open Full Tab</a>
          <button type="button" class="btn-cyber-outline" style="padding:0.25rem 0.75rem; font-size:0.72rem;" onclick="document.getElementById('lecture-pdf-viewer').style.display='none'">Close</button>
        </div>
      </div>
      <iframe src="${pdfUrl}#view=FitH" title="${title}" style="width:100%; height:540px; border:none; border-radius:0 0 12px 12px; background:#111;"></iframe>
    `;
  }

  function copyLectureCode() {
    const el = document.getElementById('active-lecture-code');
    if (!el) return;
    navigator.clipboard.writeText(el.innerText).then(() => {
      const msg = document.createElement('span');
      msg.textContent = 'Copied!';
      msg.style.cssText = 'color:var(--accent-teal); font-size:0.78rem; margin-left:8px; font-weight:700;';
      el.parentElement.querySelector('button').after(msg);
      setTimeout(() => msg.remove(), 1500);
    });
  }

  global.MLResources = {
    VIDEO_STORAGE_KEY,
    VIDEO_PASSCODE,
    isVideoUnlocked,
    setVideoUnlocked,
    updateNavVideoBadge,
    openVideoPasscodeModal,
    closeVideoPasscodeModal,
    renderLectureResources,
    togglePdfPreview,
    copyLectureCode
  };

  window.addEventListener('DOMContentLoaded', updateNavVideoBadge);
})(window);
